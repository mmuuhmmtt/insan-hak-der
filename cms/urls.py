from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.contrib.auth.views import LoginView, LogoutView
from django.urls import path

from editor import panel
from editor.views import site_content, yetim_photos

urlpatterns = [
    path("admin/", admin.site.urls),
    path("panel/", panel.dashboard, name="panel-home"),
    path("panel/giris/", LoginView.as_view(template_name="panel/login.html", next_page="/panel/"), name="panel-login"),
    path("panel/cikis/", LogoutView.as_view(next_page="/panel/giris/"), name="panel-logout"),
    path("panel/fotograflar/", panel.photos, name="panel-photo-services"),
    path("panel/fotograflar/<slug:slug>/", panel.photos, name="panel-photos"),
    path("panel/fotograflar/<slug:slug>/<int:photo_id>/", panel.photo_action, name="panel-photo-action"),
    path("panel/gorseller/<str:kind>/", panel.image_list, name="panel-images"),
    path("panel/gorseller/<str:kind>/<slug:slug>/", panel.image_edit, name="panel-image-edit"),
    path("panel/hakkimizda/", panel.about, name="panel-about"),
    path("panel/blog/", panel.blogs, name="panel-blogs"),
    path("panel/blog/yeni/", panel.blog_edit, name="panel-blog-new"),
    path("panel/blog/<int:post_id>/", panel.blog_edit, name="panel-blog-edit"),
    path("panel/blog/<int:post_id>/onizle/", panel.blog_preview, name="panel-blog-preview"),
    path("api/site-content/", site_content),
    path("api/yetim-photos/", yetim_photos),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

if settings.LOCAL_SITE_ASSETS:
    urlpatterns += static("/images/", document_root=settings.SITE_PUBLIC_ROOT / "images")
    urlpatterns += static("/videos/", document_root=settings.SITE_PUBLIC_ROOT / "videos")
