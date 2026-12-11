import json
from urllib.parse import quote

from PIL import Image
from django.conf import settings
from django.contrib.auth.models import Group, Permission
from django.core.management.base import BaseCommand
from django.db import transaction
from django.db.models import Max

from editor.models import BlogArticle, FieldPhoto, SiteContent


class Command(BaseCommand):
    help = "Mevcut site içeriklerini panele aktarır. Paneldeki düzenlemeleri korur."

    @transaction.atomic
    def handle(self, *args, **options):
        seed = json.loads((settings.BASE_DIR / "editor/initial-content.json").read_text(encoding="utf-8"))
        root = settings.BASE_DIR.parent / "public/images/saha"
        content_keys = set(SiteContent.objects.values_list("key", flat=True))
        blog_slugs = set(BlogArticle.objects.values_list("slug", flat=True))
        existing_urls = set(FieldPhoto.objects.exclude(source_url="").values_list("source_url", flat=True))
        last_positions = {
            row["service"]: row["position"]
            for row in FieldPhoto.objects.values("service").annotate(position=Max("position"))
        }
        new_photos = []
        for service in seed["services"]:
            slug = service["slug"]
            key = f"service:{slug}"
            if key not in content_keys:
                SiteContent.objects.get_or_create(key=key, defaults={
                    "label": service["title"], "original_image": service["image"] or "",
                })
            directory = root / slug
            if not directory.is_dir():
                continue
            manifest = directory / "siralama.json"
            listed = json.loads(manifest.read_text(encoding="utf-8-sig")) if manifest.is_file() else []
            files = {file.name: file for file in directory.iterdir() if file.is_file()
                     and file.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"}
                     and not file.name.lower().endswith(".poster.webp")}
            # Panel ilk açıldıktan sonra eklenen disk dosyaları mevcut panel sırasına eklenir.
            position = last_positions.get(slug) or 0
            for name in dict.fromkeys(listed + sorted(files)):
                if name not in files:
                    continue
                url = f"/images/saha/{slug}/{quote(name)}"
                if url in existing_urls:
                    continue
                with Image.open(files[name]) as image:
                    width, height = image.size
                    if image.getexif().get(274) in (5, 6, 7, 8):
                        width, height = height, width
                position += 1
                new_photos.append(FieldPhoto(service=slug, source_url=url, width=width, height=height, position=position))
        FieldPhoto.objects.bulk_create(new_photos, ignore_conflicts=True)
        for slide in seed["slides"]:
            key = f"slide:{slide['id']}"
            if key in content_keys:
                continue
            SiteContent.objects.get_or_create(key=key, defaults={
                "label": slide["title"], "original_image": slide["image"] or "",
            })
        for position, post in enumerate(seed["blog"], start=1):
            if post["slug"] in blog_slugs:
                continue
            BlogArticle.objects.get_or_create(slug=post["slug"], defaults={
                "title": post["title"], "category": post["category"], "excerpt": post["excerpt"],
                "body": "\n\n".join(post["paragraphs"]), "cover_alt": post["coverImageAlt"],
                "video_url": post.get("videoUrl", ""), "published": True, "position": position, "original": post,
            })
        about = seed["about"]
        if "about" not in content_keys:
            SiteContent.objects.get_or_create(key="about", defaults={
                "label": "Hakkımızda", "title": about["title"], "lead": about["lead"],
                "story": about["story"], "original_video": about["video"] or "",
            })
        group, _ = Group.objects.get_or_create(name="İçerik Editörü")
        group.permissions.add(*Permission.objects.filter(
            content_type__app_label="editor",
            codename__in=["view_fieldphoto", "add_fieldphoto", "change_fieldphoto"],
        ))
        self.stdout.write(self.style.SUCCESS("Site içerikleri hazır."))
