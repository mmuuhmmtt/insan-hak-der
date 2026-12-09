import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DEBUG = os.environ.get("CMS_DEBUG") == "1"
SECRET_KEY = os.environ["CMS_SECRET_KEY"]
ALLOWED_HOSTS = os.environ.get("CMS_ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")
if render_hostname := os.environ.get("RENDER_EXTERNAL_HOSTNAME"):
    ALLOWED_HOSTS.append(render_hostname)
SITE_ORIGIN = os.environ.get("CMS_SITE_ORIGIN", "http://127.0.0.1:3000").rstrip("/")
LOCAL_SITE_ASSETS = DEBUG and not os.environ.get("CMS_SITE_ORIGIN")
SITE_PUBLIC_ROOT = BASE_DIR.parent / "public"
DATA_ROOT = Path(os.environ.get("CMS_DATA_DIR", BASE_DIR))
BEHIND_HTTPS_PROXY = bool(render_hostname) or os.environ.get("CMS_BEHIND_HTTPS_PROXY") == "1"
ROOT_URLCONF = "urls"
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "editor",
]
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]
if not DEBUG:
    MIDDLEWARE.insert(1, "whitenoise.middleware.WhiteNoiseMiddleware")

if BEHIND_HTTPS_PROXY:
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    SECURE_SSL_REDIRECT = True
TEMPLATES = [{
    "BACKEND": "django.template.backends.django.DjangoTemplates",
    "APP_DIRS": True,
    "OPTIONS": {"context_processors": [
        "django.template.context_processors.request",
        "django.contrib.auth.context_processors.auth",
        "django.contrib.messages.context_processors.messages",
    ]},
}]
DATABASES = {"default": {
    "ENGINE": "django.db.backends.sqlite3",
    "NAME": DATA_ROOT / "db.sqlite3",
}}
database_url = os.environ.get("DATABASE_URL")
if render_hostname and not database_url:
    raise RuntimeError("Render üzerinde DATABASE_URL ayarlanmalıdır.")
if database_url:
    import dj_database_url

    DATABASES["default"] = dj_database_url.parse(database_url, ssl_require=True)
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]
LANGUAGE_CODE = "tr"
TIME_ZONE = "Europe/Istanbul"
USE_TZ = True
STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
MEDIA_URL = "/cms-media/"
MEDIA_ROOT = DATA_ROOT / "media"
CMS_MEDIA_PUBLIC_URL = os.environ.get("CMS_MEDIA_PUBLIC_URL", "").rstrip("/")
if CMS_MEDIA_PUBLIC_URL:
    STORAGES = {
        "default": {
            "BACKEND": "storages.backends.s3.S3Storage",
            "OPTIONS": {
                "endpoint_url": os.environ["CMS_S3_ENDPOINT"],
                "region_name": os.environ["CMS_S3_REGION"],
                "bucket_name": os.environ["CMS_S3_BUCKET"],
                "access_key": os.environ["CMS_S3_ACCESS_KEY"],
                "secret_key": os.environ["CMS_S3_SECRET_KEY"],
                "addressing_style": "path",
                "custom_domain": CMS_MEDIA_PUBLIC_URL.removeprefix("https://"),
                "querystring_auth": False,
                "file_overwrite": False,
            },
        },
        "staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage"},
    }
SECURE_CONTENT_TYPE_NOSNIFF = True
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
SESSION_COOKIE_SECURE = not DEBUG
CSRF_COOKIE_SECURE = not DEBUG
