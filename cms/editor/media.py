from django.conf import settings


def preview_url(url):
    if not url or not url.startswith("/") or url.startswith(("//", settings.MEDIA_URL)):
        return url
    if settings.LOCAL_SITE_ASSETS and url.startswith(("/images/", "/videos/")):
        return url
    return settings.SITE_ORIGIN + url
