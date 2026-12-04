from django.contrib import admin

from apps.core.models import DoctorProfile
from apps.content.models import Service, Article
from apps.appointments.models import Appointment
from apps.contact.models import ContactMessage
# Admin Branding
admin.site.site_header = "Dr. Nusrat Adiba | Dermatology Clinic"
admin.site.site_title = "Dermatology Clinic Admin"
admin.site.index_template = "admin/index.html"
admin.site.index_title = "Clinic Management Dashboard"


# Custom Admin Navigation Order
APP_ORDER = [
    "core",
    "content",
    "appointments",
    "contact",
    "auth",
]


def custom_get_app_list(request, app_label=None):
    app_list = original_get_app_list(request, app_label)

    order_map = {
        app_name: index
        for index, app_name in enumerate(APP_ORDER)
    }

    app_list.sort(
        key=lambda app: order_map.get(
            app["app_label"],
            len(APP_ORDER),
        )
    )

    return app_list


original_get_app_list = admin.site.get_app_list
admin.site.get_app_list = custom_get_app_list
def get_dashboard_stats():
    return {
        "doctor_profiles": DoctorProfile.objects.filter(
            is_published=True
        ).count(),

        "active_services": Service.objects.filter(
            is_active=True
        ).count(),

        "published_articles": Article.objects.filter(
            is_published=True
        ).count(),

        "total_appointments": Appointment.objects.count(),

        "pending_appointments": Appointment.objects.filter(
            status="pending"
        ).count(),

        "new_messages": ContactMessage.objects.filter(
            status="new"
        ).count(),
    }
# Custom Admin Dashboard
original_admin_index = admin.site.index


def custom_admin_index(request, extra_context=None):
    extra_context = extra_context or {}

    extra_context["dashboard_stats"] = get_dashboard_stats()

    return original_admin_index(
        request,
        extra_context=extra_context,
    )


admin.site.index = custom_admin_index
