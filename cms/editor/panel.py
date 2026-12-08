from pathlib import Path
from urllib.parse import urlparse
from uuid import uuid4

from django import forms
from django.conf import settings
from django.contrib import messages
from django.contrib.auth.decorators import user_passes_test
from django.db import transaction
from django.core.files.uploadedfile import UploadedFile
from django.shortcuts import get_object_or_404, redirect, render
from django.utils.text import slugify
from django.views.decorators.http import require_http_methods, require_POST

from .admin import FieldPhotoForm
from .models import BlogArticle, FieldPhoto, SiteContent


editor_required = user_passes_test(
    lambda user: user.is_active and user.is_staff and user.has_perm("editor.change_fieldphoto"),
    login_url="/panel/giris/",
)


def media_url(url):
    if url and url.startswith("/") and not url.startswith("/cms-media/"):
        return settings.SITE_ORIGIN + url
    return url


def check_image(upload):
    if upload and hasattr(upload, "image"):
        extensions = {"JPEG": {".jpg", ".jpeg"}, "PNG": {".png"}, "WEBP": {".webp"}}
        if upload.size > 15 * 1024 * 1024 or Path(upload.name).suffix.lower() not in extensions.get(upload.image.format, set()):
            raise forms.ValidationError("En fazla 15 MB boyutunda JPG, PNG veya WebP seçin.")
    return upload


class ImageForm(forms.ModelForm):
    class Meta:
        model = SiteContent
        fields = ("image",)
        widgets = {"image": forms.FileInput}

    def clean_image(self):
        return check_image(self.cleaned_data["image"])


class AboutForm(forms.ModelForm):
    class Meta:
        model = SiteContent
        fields = ("title", "lead", "story", "video")
        widgets = {"video": forms.FileInput(attrs={"accept": "video/mp4"})}

    def clean_video(self):
        video = self.cleaned_data["video"]
        if isinstance(video, UploadedFile):
            header = video.read(12)
            video.seek(0)
            if Path(video.name).suffix.lower() != ".mp4" or header[4:8] != b"ftyp" or video.size > 150 * 1024 * 1024:
                raise forms.ValidationError("En fazla 150 MB boyutunda MP4 video seçin.")
        return video


class BlogForm(forms.ModelForm):
    class Meta:
        model = BlogArticle
        fields = ("title", "category", "excerpt", "body", "cover", "cover_alt", "video_url")
        widgets = {"cover": forms.FileInput, "body": forms.Textarea(attrs={"rows": 10})}

    def clean_cover(self):
        return check_image(self.cleaned_data["cover"])

    def clean_video_url(self):
        url = self.cleaned_data["video_url"]
        parsed = urlparse(url)
        if url and (parsed.scheme != "https" or parsed.hostname not in {"youtube.com", "www.youtube.com", "youtu.be", "m.youtube.com"} or parsed.username or parsed.password):
            raise forms.ValidationError("Bir HTTPS YouTube bağlantısı girin.")
        return url


@editor_required
def dashboard(request):
    return render(request, "panel/home.html")


@editor_required
@require_http_methods(["GET", "POST"])
def photos(request, slug=None):
    services = SiteContent.objects.filter(key__startswith="service:")
    if slug is None:
        return render(request, "panel/list.html", {"title": "Saha Fotoğrafları", "links": [
            (item.label, "/panel/fotograflar/" + item.key.split(":", 1)[1] + "/") for item in services
        ]})
    service = get_object_or_404(services, pk=f"service:{slug}")
    form = FieldPhotoForm(request.POST or None, request.FILES or None)
    # Sıra ve yayın durumu yeni fotoğraflarda varsayılan olarak belirlenir.
    form.fields.pop("position")
    form.fields.pop("active")
    if request.method == "POST" and form.is_valid():
        photo = form.save(commit=False)
        photo.service = slug
        photo.position = (FieldPhoto.objects.filter(service=slug).order_by("-position")
                          .values_list("position", flat=True).first() or 0) + 1
        photo.save()
        messages.success(request, "Fotoğraf eklendi.")
        return redirect("panel-photos", slug=slug)
    items = list(FieldPhoto.objects.filter(service=slug))
    for item in items:
        item.preview_url = media_url(item.image_url)
    return render(request, "panel/photos.html", {
        "title": service.label, "slug": slug, "form": form,
        "published": [item for item in items if item.active],
        "archived": [item for item in items if not item.active],
    })


@editor_required
@require_POST
@transaction.atomic
def photo_action(request, slug, photo_id):
    photo = get_object_or_404(FieldPhoto, service=slug, pk=photo_id)
    action = request.POST.get("action")
    if action in {"archive", "restore"}:
        photo.active = action == "restore"
        photo.save(update_fields=["active"])
        messages.success(request, "Fotoğraf geri yüklendi." if photo.active else "Fotoğraf siteden kaldırıldı.")
    elif action in {"first", "up", "down"} and photo.active:
        items = list(FieldPhoto.objects.select_for_update().filter(service=slug, active=True))
        index = next(i for i, item in enumerate(items) if item.pk == photo.pk)
        target = {"first": 0, "up": max(0, index - 1), "down": min(index + 1, len(items) - 1)}[action]
        items.insert(target, items.pop(index))
        for position, item in enumerate(items, start=1):
            item.position = position
        FieldPhoto.objects.bulk_update(items, ["position"])
        messages.success(request, "Fotoğraf sırası güncellendi.")
    return redirect("panel-photos", slug=slug)


@editor_required
def image_list(request, kind):
    title = "Slider Görselleri" if kind == "slide" else "Hizmet Kartları"
    items = SiteContent.objects.filter(key__startswith=f"{kind}:")
    return render(request, "panel/list.html", {"title": title, "links": [
        (item.label, f"/panel/gorseller/{kind}/{item.key.split(':', 1)[1]}/") for item in items
    ]})


@editor_required
@require_http_methods(["GET", "POST"])
def image_edit(request, kind, slug):
    item = get_object_or_404(SiteContent, pk=f"{kind}:{slug}")
    form = ImageForm(request.POST or None, request.FILES or None, instance=item)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Görsel güncellendi.")
        return redirect("panel-images", kind=kind)
    return render(request, "panel/form.html", {"title": item.label, "form": form,
        "image": media_url(item.image_url), "back": f"/panel/gorseller/{kind}/"})


@editor_required
@require_http_methods(["GET", "POST"])
def about(request):
    item = get_object_or_404(SiteContent, pk="about")
    form = AboutForm(request.POST or None, request.FILES or None, instance=item)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Hakkımızda sayfası güncellendi.")
        return redirect("panel-about")
    return render(request, "panel/form.html", {"title": "Hakkımızda", "form": form,
        "video": media_url(item.video_url), "back": "/panel/"})


@editor_required
def blogs(request):
    return render(request, "panel/blogs.html", {"title": "Blog Yazıları", "posts": BlogArticle.objects.all()})


@editor_required
@require_http_methods(["GET", "POST"])
def blog_edit(request, post_id=None):
    post = get_object_or_404(BlogArticle, pk=post_id) if post_id else BlogArticle()
    form = BlogForm(request.POST or None, request.FILES or None, instance=post)
    if request.method == "POST" and form.is_valid():
        article = form.save(commit=False)
        if not article.slug:
            stem = slugify(article.title)[:145]
            article.slug = f"{stem or 'yazi'}-{uuid4().hex[:8]}"
            article.position = 2
        article.published = request.POST.get("status") == "publish"
        article.save()
        messages.success(request, "Yazı yayınlandı." if article.published else "Taslak kaydedildi.")
        return redirect("panel-blogs")
    image = post.cover.url if post.cover else post.original.get("coverImageUrl")
    return render(request, "panel/form.html", {"title": post.title or "Yeni Blog Yazısı", "form": form,
        "image": media_url(image), "post": post, "back": "/panel/blog/", "blog": True})


@editor_required
def blog_preview(request, post_id):
    post = get_object_or_404(BlogArticle, pk=post_id)
    image = post.cover.url if post.cover else post.original.get("coverImageUrl")
    return render(request, "panel/preview.html", {"title": post.title, "post": post, "image": media_url(image)})
