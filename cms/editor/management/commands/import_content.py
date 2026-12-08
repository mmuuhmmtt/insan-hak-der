import json
from urllib.parse import quote

from PIL import Image
from django.conf import settings
from django.contrib.auth.models import Group, Permission
from django.core.management.base import BaseCommand
from django.db import transaction

from editor.models import BlogArticle, FieldPhoto, SiteContent


class Command(BaseCommand):
    help = "Mevcut site içeriklerini panele aktarır. Paneldeki düzenlemeleri korur."

    @transaction.atomic
    def handle(self, *args, **options):
        seed = json.loads((settings.BASE_DIR / "editor/initial-content.json").read_text(encoding="utf-8"))
        root = settings.BASE_DIR.parent / "public/images/saha"
        for service in seed["services"]:
            slug = service["slug"]
            SiteContent.objects.get_or_create(key=f"service:{slug}", defaults={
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
            photos = FieldPhoto.objects.filter(service=slug)
            position = photos.order_by("-position").values_list("position", flat=True).first() or 0
            for name in dict.fromkeys(listed + sorted(files)):
                if name not in files:
                    continue
                url = f"/images/saha/{slug}/{quote(name)}"
                if FieldPhoto.objects.filter(source_url=url).exists():
                    continue
                with Image.open(files[name]) as image:
                    width, height = image.size
                    if image.getexif().get(274) in (5, 6, 7, 8):
                        width, height = height, width
                position += 1
                FieldPhoto.objects.create(service=slug, source_url=url, width=width, height=height, position=position)
        for slide in seed["slides"]:
            SiteContent.objects.get_or_create(key=f"slide:{slide['id']}", defaults={
                "label": slide["title"], "original_image": slide["image"] or "",
            })
        for position, post in enumerate(seed["blog"], start=1):
            BlogArticle.objects.get_or_create(slug=post["slug"], defaults={
                "title": post["title"], "category": post["category"], "excerpt": post["excerpt"],
                "body": "\n\n".join(post["paragraphs"]), "cover_alt": post["coverImageAlt"],
                "video_url": post.get("videoUrl", ""), "published": True, "position": position, "original": post,
            })
        about = seed["about"]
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
