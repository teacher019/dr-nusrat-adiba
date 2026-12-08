from django.contrib import admin
from django.urls import include, path

from . import admin as admin_config

from django.conf import settings
from django.conf.urls.static import static
urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/", include("apps.core.urls")),

    path(
        "api/appointments/",
        include("apps.appointments.urls"),
    ),

    path(
        "api/contact/",
        include("apps.contact.urls"),
    ),
]
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )