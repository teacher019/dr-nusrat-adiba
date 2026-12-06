from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import DoctorProfile, ClinicInformation, WebsiteSettings
from apps.content.models import (
    Service,
    SkinCareTip,
    Article,
    FAQ,
    HomepageContent,
)
from apps.content.models import Service, SkinCareTip, Article, FAQ
from .serializers import (
    DoctorProfileSerializer,
    ClinicInformationSerializer,
    WebsiteSettingsSerializer,
    ServiceSerializer,
    SkinCareTipSerializer,
    ArticleSerializer,
    FAQSerializer,
    HomepageContentSerializer,
)

class DoctorProfileListView(generics.ListAPIView):
    serializer_class = DoctorProfileSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            DoctorProfile.objects
            .filter(is_published=True)
            .prefetch_related(
                "qualifications",
                "trainings",
                "achievements",
            )
            .order_by("id")
        )
class ClinicInformationListView(generics.ListAPIView):
    serializer_class = ClinicInformationSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            ClinicInformation.objects
            .filter(is_published=True)
            .order_by("id")
        )
class WebsiteSettingsDetailView(generics.RetrieveAPIView):
    serializer_class = WebsiteSettingsSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        return WebsiteSettings.objects.filter(pk=1).first()
class ServiceListView(generics.ListAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            Service.objects
            .filter(is_active=True)
            .order_by("display_order", "id")
        )
class SkinCareTipListView(generics.ListAPIView):
    serializer_class = SkinCareTipSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            SkinCareTip.objects
            .filter(is_active=True)
            .order_by("display_order", "id")
        )
class ArticleListView(generics.ListAPIView):
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            Article.objects
            .filter(is_published=True)
            .order_by("-publication_date", "display_order", "id")
        )
class FAQListView(generics.ListAPIView):
    serializer_class = FAQSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            FAQ.objects
            .filter(is_active=True)
            .order_by("display_order", "id")
        )
class HomepageContentDetailView(generics.RetrieveAPIView):
    serializer_class = HomepageContentSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        from django.shortcuts import get_object_or_404

        return get_object_or_404(HomepageContent, pk=1)