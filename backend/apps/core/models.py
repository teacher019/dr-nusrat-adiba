from django.db import models


class DoctorProfile(models.Model):
    name = models.CharField(max_length=150)
    professional_title = models.CharField(max_length=200, blank=True)
    profile_image = models.ImageField(
        upload_to="doctor/profile/",
        blank=True,
        null=True,
    )
    short_bio = models.TextField(blank=True)
    full_bio = models.TextField(blank=True)

    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Doctor Profile"
        verbose_name_plural = "Doctor Profile"

    def __str__(self):
        return self.name

class DoctorQualification(models.Model):
    doctor = models.ForeignKey(
        DoctorProfile,
        on_delete=models.CASCADE,
        related_name="qualifications",
    )
    degree_name = models.CharField(max_length=200)
    institution = models.CharField(max_length=250, blank=True)
    passing_year = models.PositiveIntegerField(
        blank=True,
        null=True,
    )
    description = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Doctor Qualification"
        verbose_name_plural = "Doctor Qualifications"

    def __str__(self):
        return self.degree_name

class DoctorTraining(models.Model):
    doctor = models.ForeignKey(
        DoctorProfile,
        on_delete=models.CASCADE,
        related_name="trainings",
    )
    training_name = models.CharField(max_length=250)
    institution = models.CharField(max_length=250, blank=True)
    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)
    description = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Doctor Training"
        verbose_name_plural = "Doctor Trainings"

    def __str__(self):
        return self.training_name

class DoctorAchievement(models.Model):
    doctor = models.ForeignKey(
        DoctorProfile,
        on_delete=models.CASCADE,
        related_name="achievements",
    )
    achievement_title = models.CharField(max_length=250)
    awarding_organization = models.CharField(
        max_length=250,
        blank=True,
    )
    achievement_date = models.DateField(blank=True, null=True)
    description = models.TextField(blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Doctor Achievement"
        verbose_name_plural = "Doctor Achievements"

    def __str__(self):
        return self.achievement_title
class ClinicInformation(models.Model):
    clinic_name = models.CharField(max_length=200, blank=True)
    address = models.TextField(blank=True)
    phone_number = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    visiting_hours = models.TextField(blank=True)
    google_maps_url = models.URLField(blank=True)
    additional_information = models.TextField(blank=True)

    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Clinic Information"
        verbose_name_plural = "Clinic Information"

    def __str__(self):
        return self.clinic_name or "Clinic Information"
class WebsiteSettings(models.Model):
    website_name = models.CharField(max_length=200, blank=True)
    tagline = models.CharField(max_length=250, blank=True)

    logo = models.ImageField(
        upload_to="website/",
        blank=True,
        null=True,
    )

    favicon = models.ImageField(
        upload_to="website/",
        blank=True,
        null=True,
    )

    default_language = models.CharField(
        max_length=10,
        default="en",
    )

    contact_email = models.EmailField(blank=True)
    footer_text = models.TextField(blank=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Website Settings"
        verbose_name_plural = "Website Settings"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass

    def __str__(self):
        return self.website_name or "Website Settings"