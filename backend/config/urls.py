from django.contrib import admin
from django.urls import include, path

from . import admin as admin_config


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("apps.core.urls")),
]