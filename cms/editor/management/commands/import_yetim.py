import json
from urllib.parse import quote

from PIL import Image
from django.conf import settings
from django.contrib.auth.models import Group, Permission
from django.core.management.base import BaseCommand
from django.db import transaction

from editor.models import FieldPhoto


class Command(BaseCommand):
    help = "Yetim Hamiliği fotoğraflarını aktarır ve editör grubunu hazırlar."

    @transaction.atomic
    def handle(self, *args, **options):
        directory = settings.BASE_DIR.parent / "public/images/saha/yetim-hamiligi"
        names = json.loads((directory / "siralama.json").read_text(encoding="utf-8-sig"))
        photos = {
            file.name: file for file in directory.iterdir()
            if file.is_file() and file.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"}
            and not file.name.lower().endswith(".poster.webp")
        }
        ordered = list(dict.fromkeys(names + sorted(photos)))
        created = 0
        for position, name in enumerate(ordered, start=1):
            if name not in photos:
                continue
            url = "/images/saha/yetim-hamiligi/" + quote(name)
            if FieldPhoto.objects.filter(source_url=url).exists():
                continue
            with Image.open(photos[name]) as image:
                width, height = image.size
                if image.getexif().get(274) in (5, 6, 7, 8):
                    width, height = height, width
            FieldPhoto.objects.create(source_url=url, width=width, height=height, position=position)
            created += 1
        group, _ = Group.objects.get_or_create(name="İçerik Editörü")
        group.permissions.add(*Permission.objects.filter(
            content_type__app_label="editor",
            codename__in=["view_fieldphoto", "add_fieldphoto", "change_fieldphoto"],
        ))
        self.stdout.write(self.style.SUCCESS(f"Aktarılan yeni fotoğraf: {created}"))
