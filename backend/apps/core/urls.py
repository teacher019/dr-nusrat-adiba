from django.urls import path

from .views import (
    DoctorProfileListView,
    ClinicInformationListView,
    WebsiteSettingsDetailView,
    ServiceListView,
    SkinCareTipListView,
    ArticleListView,
    FAQListView,
    HomepageContentDetailView,
)

urlpatterns = [
    path(
        "doctor/",
        DoctorProfileListView.as_view(),
        name="doctor-profile-list",
    ),
    path(
        "clinic/",
        ClinicInformationListView.as_view(),
        name="clinic-information-list",
    ),
    path(
        "settings/",
        WebsiteSettingsDetailView.as_view(),
        name="website-settings-detail",
    ),
    path(
    "services/",
    ServiceListView.as_view(),
    name="service-list",
    ),
    path(
    "skin-care-tips/",
    SkinCareTipListView.as_view(),
    name="skin-care-tip-list",
    ),
    path(
    "articles/",
    ArticleListView.as_view(),
    name="article-list",
    ),
    path(
    "faqs/",
    FAQListView.as_view(),
    name="faq-list",
    ),
    path(
    "homepage/",
    HomepageContentDetailView.as_view(),
    name="homepage-content-detail",
    ),
]