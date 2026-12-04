from django.contrib import admin
from .models import Appointment

@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):

    list_display = (
        "patient_name",
        "phone_number",
        "preferred_date",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "preferred_date",
        "created_at",
    )

    search_fields = (
        "patient_name",
        "phone_number",
        "email",
    )

    list_editable = (
        "status",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = (
        "-created_at",
    )

    date_hierarchy = "preferred_date"