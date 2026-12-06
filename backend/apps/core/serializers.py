from rest_framework import serializers
from apps.content.models import HomepageContent
from .models import (
    DoctorProfile,
    DoctorQualification,
    DoctorTraining,
    DoctorAchievement,
    ClinicInformation,
    WebsiteSettings,
)

from apps.content.models import Service


class DoctorQualificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorQualification
        fields = [
            "id",
            "degree_name",
            "institution",
            "passing_year",
            "description",
        ]

class DoctorTrainingSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorTraining
        fields = [
            "id",
            "training_name",
            "institution",
            "start_date",
            "end_date",
            "description",
        ]

class DoctorAchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorAchievement
        fields = [
            "id",
            "achievement_title",
            "awarding_organization",
            "achievement_date",
            "description",
        ]

class DoctorProfileSerializer(serializers.ModelSerializer):
    qualifications = DoctorQualificationSerializer(many=True, read_only=True)
    trainings = DoctorTrainingSerializer(many=True, read_only=True)
    achievements = DoctorAchievementSerializer(many=True, read_only=True)

    profile_image = serializers.ImageField(read_only=True)

    class Meta:
        model = DoctorProfile
        fields = [
            "id",
            "name",
            "professional_title",
            "profile_image",
            "short_bio",
            "full_bio",
            "qualifications",
            "trainings",
            "achievements",
        ]

class ClinicInformationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClinicInformation
        fields = [
            "id",
            "clinic_name",
            "address",
            "phone_number",
            "email",
            "visiting_hours",
            "google_maps_url",
            "additional_information",
        ]
class WebsiteSettingsSerializer(serializers.ModelSerializer):
    logo = serializers.ImageField(read_only=True)
    favicon = serializers.ImageField(read_only=True)

    class Meta:
        model = WebsiteSettings
        fields = [
            "id",
            "website_name",
            "tagline",
            "logo",
            "favicon",
            "default_language",
            "contact_email",
            "footer_text",
            "updated_at",
        ]
class ServiceSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(read_only=True)

    class Meta:
        model = Service
        fields = [
            "id",
            "name_bn",
            "name_en",
            "description_bn",
            "description_en",
            "image",
            "display_order",
            "is_featured",
        ]
from apps.content.models import SkinCareTip


class SkinCareTipSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(read_only=True)

    class Meta:
        model = SkinCareTip
        fields = [
            "id",
            "title_bn",
            "title_en",
            "description_bn",
            "description_en",
            "image",
            "display_order",
            "is_featured",
        ]
from apps.content.models import Article


class ArticleSerializer(serializers.ModelSerializer):
    cover_image = serializers.ImageField(read_only=True)

    class Meta:
        model = Article
        fields = [
            "id",
            "title_bn",
            "title_en",
            "slug",
            "summary_bn",
            "summary_en",
            "content_bn",
            "content_en",
            "cover_image",
            "author_name",
            "publication_date",
            "display_order",
            "is_featured",
        ]
from apps.content.models import FAQ


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = [
            "id",
            "question_bn",
            "question_en",
            "answer_bn",
            "answer_en",
            "display_order",
        ]
class HomepageContentSerializer(serializers.ModelSerializer):
    hero_image = serializers.ImageField(read_only=True)
    about_image = serializers.ImageField(read_only=True)

    class Meta:
        model = HomepageContent
        fields = [
            "id",
            "hero_heading_bn",
            "hero_heading_en",
            "hero_subtitle_bn",
            "hero_subtitle_en",
            "hero_image",
            "hero_button_text_bn",
            "hero_button_text_en",
            "about_heading_bn",
            "about_heading_en",
            "about_description_bn",
            "about_description_en",
            "about_image",
            "updated_at",
        ]