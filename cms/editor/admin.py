from pathlib import Path

from PIL import Image
from django import forms
from django.conf import settings
from django.contrib import admin
from django.core.exceptions import PermissionDenied
from django.http import Http404
from django.shortcuts import get_object_or_404, redirect
from django.template.response import TemplateResponse
from django.urls import path, reverse
from django.views.decorators.http import require_http_methods
from django.utils.html import format_html

from .models import FieldPhoto


class FieldPhotoForm(forms.ModelForm):
    class Meta:
        model = FieldPhoto
        fields = ("upload", "description", "position", "active")
        widgets = {"upload": forms.FileInput}

    def clean_upload(self):
        upload = self.cleaned_data.get("upload")
        if not upload:
            if not self.instance.pk:
                raise forms.ValidationError("Bir fotoğraf seçin.")
            return upload
        if not hasattr(upload, "image"):
            return upload
        if upload.size > 15 * 1024 * 1024:
            raise forms.ValidationError("Fotoğraf en fazla 15 MB olabilir.")
        extensions = {"JPEG": {".jpg", ".jpeg"}, "PNG": {".png"}, "WEBP": {".webp"}}
        if Path(upload.name).suffix.lower() not in extensions.get(upload.image.format, set()):
            raise forms.ValidationError("JPG, PNG veya WebP biçiminde bir fotoğraf seçin.")
        upload.seek(0)
        try:
            with Image.open(upload) as image:
                width, height = image.size
                if image.getexif().get(274) in (5, 6, 7, 8):
                    width, height = height, width
                image.load()
        except OSError as error:
            raise forms.ValidationError("Fotoğraf dosyası okunamadı.") from error
        self.instance.width, self.instance.height = width, height
        upload.seek(0)
        return upload


@admin.register(FieldPhoto)
class FieldPhotoAdmin(admin.ModelAdmin):
    form = FieldPhotoForm
    fields = ("thumbnail", "upload", "description", "position", "active", "photo_action")
    readonly_fields = ("thumbnail", "photo_action")
    list_display = ("thumbnail", "description", "position", "active", "photo_action")
    list_display_links = ("thumbnail",)
    list_editable = ("position", "active")
    list_filter = ("active",)
    search_fields = ("description", "source_url", "upload")
    actions = ("archive", "restore")

    def has_delete_permission(self, request, obj=None):
        return False

    def get_urls(self):
        return [
            path(
                "<int:photo_id>/yayin/<str:action>/",
                self.admin_site.admin_view(require_http_methods(["GET", "POST"])(self.change_visibility)),
                name="editor_fieldphoto_visibility",
            ),
        ] + super().get_urls()

    @admin.display(description="İşlem")
    def photo_action(self, photo):
        if not photo or not photo.pk:
            return "—"
        action, label = ("sil", "Sil") if photo.active else ("geri-yukle", "Geri yükle")
        url = reverse("admin:editor_fieldphoto_visibility", args=[photo.pk, action])
        return format_html('<a href="{}">{}</a>', url, label)

    def change_visibility(self, request, photo_id, action):
        states = {"sil": False, "geri-yukle": True}
        photo = get_object_or_404(self.get_queryset(request), pk=photo_id)
        if not self.has_change_permission(request, photo):
            raise PermissionDenied
        if action not in states:
            raise Http404

        active = states[action]
        list_url = reverse("admin:editor_fieldphoto_changelist")
        if request.method == "POST":
            if photo.active != active:
                photo.active = active
                photo.save(update_fields=["active"])
                self.log_change(request, photo, "Fotoğraf geri yüklendi." if active else "Fotoğraf yayından kaldırıldı.")
            self.message_user(request, "Fotoğraf geri yüklendi." if active else "Fotoğraf yayından kaldırıldı.")
            return redirect(list_url)

        return TemplateResponse(request, "admin/editor/fieldphoto/visibility.html", {
            **self.admin_site.each_context(request),
            "title": "Fotoğrafı geri yükle" if active else "Fotoğrafı sil",
            "description": "Fotoğraf yeniden galeride görünecek." if active else
                "Fotoğraf galeriden kaldırılacak. İsterseniz daha sonra geri yükleyebilirsiniz.",
            "label": "Geri yükle" if active else "Sil",
            "list_url": list_url,
            "photo": photo,
        })

    @admin.display(description="Fotoğraf")
    def thumbnail(self, photo):
        if not photo or not photo.image_url:
            return "—"
        url = photo.image_url
        if not photo.upload:
            url = settings.SITE_ORIGIN + url
        return format_html('<img width="96" src="{}" alt="">', url)

    @admin.action(description="Seçilen fotoğrafları sil (geri alınabilir)", permissions=["change"])
    def archive(self, request, queryset):
        queryset.update(active=False)

    @admin.action(description="Seçilen fotoğrafları geri yükle", permissions=["change"])
    def restore(self, request, queryset):
        queryset.update(active=True)


admin.site.site_header = "İnsan Hak-Der İçerik Yönetimi"
admin.site.site_title = "İnsan Hak-Der İçerik Yönetimi"
admin.site.index_title = "İçerik"
