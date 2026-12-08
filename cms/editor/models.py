from pathlib import Path
from uuid import uuid4

from django.db import models


def upload_path(instance, filename):
    return f"{instance.service}/{uuid4().hex}{Path(filename).suffix.lower()}"


def content_upload_path(instance, filename):
    return f"icerik/{uuid4().hex}{Path(filename).suffix.lower()}"


class FieldPhoto(models.Model):
    service = models.SlugField(default="yetim-hamiligi", db_index=True)
    upload = models.ImageField("Yeni fotoğraf", upload_to=upload_path, blank=True)
    source_url = models.CharField(max_length=512, blank=True, unique=True, null=True)
    width = models.PositiveIntegerField()
    height = models.PositiveIntegerField()
    description = models.CharField("Fotoğraf açıklaması", max_length=180, blank=True)
    position = models.PositiveIntegerField(
        "Sıra", default=9999, help_text="Küçük numaralar önce gösterilir. İlk fotoğraf detay kapağı olur."
    )
    active = models.BooleanField("Yayında", default=True)

    class Meta:
        ordering = ("position", "pk")
        verbose_name = "Yetim Hamiliği fotoğrafı"
        verbose_name_plural = "Yetim Hamiliği fotoğrafları"

    @property
    def image_url(self):
        return self.upload.url if self.upload else self.source_url

    def __str__(self):
        return self.description or Path(self.upload.name or self.source_url or "").name


class SiteContent(models.Model):
    key = models.CharField(max_length=100, primary_key=True)
    label = models.CharField(max_length=160)
    title = models.CharField("Başlık", max_length=160, blank=True)
    lead = models.TextField("Giriş metni", blank=True)
    story = models.TextField("Kuruluş hikâyesi", blank=True)
    original_image = models.CharField(max_length=512, blank=True)
    original_video = models.CharField(max_length=512, blank=True)
    image = models.ImageField("Yeni fotoğraf", upload_to=content_upload_path, blank=True)
    video = models.FileField("Yeni video (MP4)", upload_to=content_upload_path, blank=True)

    @property
    def image_url(self):
        return self.image.url if self.image else self.original_image or None

    @property
    def video_url(self):
        return self.video.url if self.video else self.original_video or None


class BlogArticle(models.Model):
    CATEGORIES = [(name, name) for name in ("Saha Haberleri", "İnsani Diplomasi", "Basında Biz")]
    slug = models.SlugField(unique=True, max_length=160)
    title = models.CharField("Başlık", max_length=180)
    category = models.CharField("Kategori", max_length=32, choices=CATEGORIES)
    excerpt = models.TextField("Kısa özet")
    body = models.TextField("Yazı metni")
    cover = models.ImageField("Kapak fotoğrafı", upload_to=content_upload_path, blank=True)
    cover_alt = models.CharField("Fotoğraf açıklaması", max_length=180, blank=True)
    video_url = models.URLField("YouTube bağlantısı", blank=True)
    published = models.BooleanField("Yayında", default=False)
    position = models.IntegerField(default=0)
    original = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ("position", "-pk")
