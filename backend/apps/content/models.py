from django.db import models

class Service(models.Model):
    name_bn = models.CharField(max_length=200, blank=True)
    name_en = models.CharField(max_length=200, blank=True)

    description_bn = models.TextField(blank=True)
    description_en = models.TextField(blank=True)

    image = models.ImageField(
        upload_to="services/",
        blank=True,
        null=True,
    )

    display_order = models.PositiveIntegerField(default=0)

    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Service"
        verbose_name_plural = "Services"

    def __str__(self):
        return self.name_en or self.name_bn or "Service"
class SkinCareTip(models.Model):
    title_bn = models.CharField(max_length=200, blank=True)
    title_en = models.CharField(max_length=200, blank=True)

    description_bn = models.TextField(blank=True)
    description_en = models.TextField(blank=True)

    image = models.ImageField(
        upload_to="skin-care-tips/",
        blank=True,
        null=True,
    )

    display_order = models.PositiveIntegerField(default=0)

    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Skin Care Tip"
        verbose_name_plural = "Skin Care Tips"

    def __str__(self):
        return self.title_en or self.title_bn or "Skin Care Tip"
class Article(models.Model):
    title_bn = models.CharField(max_length=250, blank=True)
    title_en = models.CharField(max_length=250, blank=True)

    slug = models.SlugField(
        max_length=250,
        unique=True,
        blank=True,
    )

    summary_bn = models.TextField(blank=True)
    summary_en = models.TextField(blank=True)

    content_bn = models.TextField(blank=True)
    content_en = models.TextField(blank=True)

    cover_image = models.ImageField(
        upload_to="articles/",
        blank=True,
        null=True,
    )

    author_name = models.CharField(max_length=200, blank=True)

    publication_date = models.DateField(
        blank=True,
        null=True,
    )

    display_order = models.PositiveIntegerField(default=0)

    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-publication_date", "display_order", "id"]
        verbose_name = "Article"
        verbose_name_plural = "Articles"

    def __str__(self):
        return self.title_en or self.title_bn or "Article"
class FAQ(models.Model):
    question_bn = models.CharField(max_length=500, blank=True)
    question_en = models.CharField(max_length=500, blank=True)

    answer_bn = models.TextField(blank=True)
    answer_en = models.TextField(blank=True)

    display_order = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question_en or self.question_bn or "FAQ"
class HomepageContent(models.Model):
    # Hero Section
    hero_heading_bn = models.CharField(max_length=250, blank=True)
    hero_heading_en = models.CharField(max_length=250, blank=True)

    hero_subtitle_bn = models.TextField(blank=True)
    hero_subtitle_en = models.TextField(blank=True)

    hero_image = models.ImageField(
        upload_to="homepage/",
        blank=True,
        null=True,
    )

    hero_button_text_bn = models.CharField(max_length=100, blank=True)
    hero_button_text_en = models.CharField(max_length=100, blank=True)

    # About Section
    about_heading_bn = models.CharField(max_length=250, blank=True)
    about_heading_en = models.CharField(max_length=250, blank=True)

    about_description_bn = models.TextField(blank=True)
    about_description_en = models.TextField(blank=True)

    about_image = models.ImageField(
        upload_to="homepage/",
        blank=True,
        null=True,
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Homepage Content"
        verbose_name_plural = "Homepage Content"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass

    def __str__(self):
        return "Homepage Content"