import re

from django.http import JsonResponse
from django.views.decorators.http import require_GET

from .models import BlogArticle, FieldPhoto, SiteContent


@require_GET
def site_content(request):
    entries = list(SiteContent.objects.all())
    services = {entry.key.removeprefix("service:"): entry.label
                for entry in entries if entry.key.startswith("service:")}
    photos = {slug: [] for slug in services}
    for photo in FieldPhoto.objects.filter(active=True, service__in=services):
        photos[photo.service].append({
            "url": photo.image_url, "width": photo.width, "height": photo.height,
            "caption": photo.description or f"{services[photo.service]} – Saha fotoğrafı",
        })
    blog = []
    for post in BlogArticle.objects.filter(published=True):
        blog.append({
            "publishedDate": "", "readingTime": "", "author": "İnsan Hak-Der", "tags": [],
            "relatedServiceSlug": "acil-yardim-calismalari", "relatedServiceTitle": "Acil Yardım Çalışmaları",
            **post.original, "slug": post.slug, "title": post.title,
            "category": post.category, "excerpt": post.excerpt,
            "paragraphs": [part.strip() for part in re.split(r"\r?\n\s*\r?\n", post.body) if part.strip()],
            "coverImageUrl": post.cover.url if post.cover else post.original.get("coverImageUrl"),
            "coverImageAlt": post.cover_alt or post.title, "videoUrl": post.video_url or None,
        })
    return JsonResponse({
        "photos": photos, "blog": blog,
        "images": {entry.key: entry.image_url for entry in entries if entry.image},
        "about": next(({
            "title": item.title, "lead": item.lead, "story": item.story, "video": item.video_url,
        } for item in entries if item.key == "about"), None),
    })


@require_GET
def yetim_photos(request):
    photos = [{"url": photo.image_url, "width": photo.width, "height": photo.height,
               "caption": photo.description or "Yetim Hamiliği – Saha fotoğrafı"}
              for photo in FieldPhoto.objects.filter(active=True, service="yetim-hamiligi")]
    return JsonResponse({"photos": photos})
