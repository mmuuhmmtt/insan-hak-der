import os

from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = "İlk yönetici hesabını ortam değişkenlerinden oluşturur."

    def handle(self, *args, **options):
        username = os.environ.get("DJANGO_SUPERUSER_USERNAME")
        password = os.environ.get("DJANGO_SUPERUSER_PASSWORD")
        if not username and not password:
            return
        if not username or not password:
            raise CommandError("Yönetici kullanıcı adı ve parolası birlikte ayarlanmalıdır.")

        users = get_user_model()
        existing_user = users.objects.filter(username=username).first()
        if existing_user:
            if not existing_user.is_superuser:
                raise CommandError("Bu kullanıcı adı mevcut bir yönetici hesabına ait değil.")
            return

        try:
            validate_password(password, users(username=username))
        except ValidationError as error:
            raise CommandError("Yönetici parolası Django parola kurallarını karşılamıyor.") from error

        users.objects.create_superuser(username=username, password=password)
        self.stdout.write(self.style.SUCCESS("İlk yönetici hesabı oluşturuldu."))
