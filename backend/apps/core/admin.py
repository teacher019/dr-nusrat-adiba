from django.contrib import admin

from .models import (
    DoctorProfile,
    DoctorQualification,
    DoctorTraining,
    DoctorAchievement,
    ClinicInformation,
     WebsiteSettings,
)


class DoctorQualificationInline(admin.TabularInline):
    model = DoctorQualification
    extra = 1


class DoctorTrainingInline(admin.TabularInline):
    model = DoctorTraining
    extra = 1


class DoctorAchievementInline(admin.TabularInline):
    model = DoctorAchievement
    extra = 1


@admin.register(DoctorProfile)
class DoctorProfileAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "professional_title",
        "is_published",
        "updated_at",
    )

    list_filter = ("is_published",)

    search_fields = (
        "name",
        "professional_title",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    inlines = [
        DoctorQualificationInline,
        DoctorTrainingInline,
        DoctorAchievementInline,
    ]
@admin.register(ClinicInformation)
class ClinicInformationAdmin(admin.ModelAdmin):
    list_display = (
        "clinic_name",
        "phone_number",
        "email",
        "is_published",
        "updated_at",
    )

    list_filter = ("is_published",)

    search_fields = (
        "clinic_name",
        "address",
        "phone_number",
        "email",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
@admin.register(WebsiteSettings)
class WebsiteSettingsAdmin(admin.ModelAdmin):
    list_display = (
        "website_name",
        "default_language",
        "contact_email",
        "updated_at",
    )

    readonly_fields = ("updated_at",)

    def has_add_permission(self, request):
        return not WebsiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False