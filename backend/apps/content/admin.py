from django.contrib import admin

from .models import Service, SkinCareTip, Article, FAQ, HomepageContent
@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = (
        "name_en",
        "name_bn",
        "display_order",
        "is_featured",
        "is_active",
        "updated_at",
    )

    list_filter = (
        "is_active",
        "is_featured",
    )

    search_fields = (
        "name_bn",
        "name_en",
        "description_bn",
        "description_en",
    )

    list_editable = (
        "display_order",
        "is_featured",
        "is_active",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
@admin.register(SkinCareTip)
class SkinCareTipAdmin(admin.ModelAdmin):
    list_display = (
        "title_en",
        "title_bn",
        "display_order",
        "is_featured",
        "is_active",
        "updated_at",
    )

    list_filter = (
        "is_active",
        "is_featured",
    )

    search_fields = (
        "title_bn",
        "title_en",
        "description_bn",
        "description_en",
    )

    list_editable = (
        "display_order",
        "is_featured",
        "is_active",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = (
        "title_en",
        "title_bn",
        "author_name",
        "publication_date",
        "is_featured",
        "is_published",
        "updated_at",
    )

    list_filter = (
        "is_published",
        "is_featured",
        "publication_date",
    )

    search_fields = (
        "title_bn",
        "title_en",
        "slug",
        "summary_bn",
        "summary_en",
    )

    list_editable = (
        "is_featured",
        "is_published",
    )

    prepopulated_fields = {
        "slug": ("title_en",),
    }

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    date_hierarchy = "publication_date"
@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = (
        "question_en",
        "question_bn",
        "display_order",
        "is_active",
        "updated_at",
    )

    list_filter = (
        "is_active",
    )

    search_fields = (
        "question_bn",
        "question_en",
        "answer_bn",
        "answer_en",
    )

    list_editable = (
        "display_order",
        "is_active",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
@admin.register(HomepageContent)
class HomepageContentAdmin(admin.ModelAdmin):
    fieldsets = (
        (
            "Hero Section",
            {
                "fields": (
                    "hero_heading_bn",
                    "hero_heading_en",
                    "hero_subtitle_bn",
                    "hero_subtitle_en",
                    "hero_image",
                    "hero_button_text_bn",
                    "hero_button_text_en",
                ),
            },
        ),
        (
            "About Section",
            {
                "fields": (
                    "about_heading_bn",
                    "about_heading_en",
                    "about_description_bn",
                    "about_description_en",
                    "about_image",
                ),
            },
        ),
        (
            "System Information",
            {
                "fields": ("updated_at",),
            },
        ),
    )

    readonly_fields = ("updated_at",)

    def has_add_permission(self, request):
        return not HomepageContent.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False