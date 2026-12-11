from django.contrib.auth import get_user_model
from django.db import models
from django.utils.text import slugify
from datetime import time, datetime, date, timedelta
from django_jalali.db import models as jmodels

# Create your models here.
User = get_user_model()


class AdType(models.Model):
    title = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100, allow_unicode=True, blank=True)
    description = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    key_word = models.CharField(max_length=100, blank=True, null=True)

    def save(
            self,
            *args, **kwargs
    ):
        if not self.slug:
            self.slug = slugify(self.title, allow_unicode=True)
        if 'update_fields' in kwargs and 'slug' not in kwargs['update_fields']:
            kwargs['update_fields'] = set(kwargs['update_fields'])
            kwargs['update_fields'].add('slug')
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title}"


class ContractedNewspapers(models.Model):
    class AdScopeChoices(models.TextChoices):
        PROVINCIAL = 'provincial', 'استانی'
        NATIONWIDE = 'nationwide', 'سراسری'

    title = models.CharField(max_length=100, unique=True)
    scope = models.CharField(max_length=20, choices=AdScopeChoices.choices, default=AdScopeChoices.NATIONWIDE)
    slug = models.SlugField(max_length=100, allow_unicode=True, blank=True)
    is_active = models.BooleanField(default=True)
    key_word = models.CharField(max_length=100, null=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title, allow_unicode=True)
        if 'update_fields' in kwargs and 'slug' not in kwargs['update_fields']:
            kwargs['update_fields'] = set(kwargs['update_fields'])
            kwargs['update_fields'].add('slug')
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title}"


class Ad(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ads')
    contracted_newspapers = models.ForeignKey(ContractedNewspapers, models.CASCADE, related_name="ads")
    ad_type = models.ForeignKey(AdType, models.CASCADE, related_name="ads")
    title = models.CharField(max_length=100)
    is_locked = models.BooleanField(default=False)
    content = models.TextField()
    word_count = models.PositiveIntegerField(default=0)
    total_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    image = models.ImageField(upload_to="ads/images/", blank=True, null=True)
    STATUS_CHOICES = (
        ('pending_payment', 'در انتظار پرداخت'),
        ('approved', 'تایید شده و در صف چاپ'),
        ('rejected', 'رد شده'),
    )
    status = models.CharField(max_length=100, choices=STATUS_CHOICES, default='pending_payment')
    print_date = jmodels.jDateField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):

        if self.is_locked and self.pk:
            update_fields = kwargs.get("update_fields", [])
            if update_fields and "is_locked" not in update_fields and "status" not in update_fields:
                raise Exception("آگهی قفل شده! نمیتونی ویرایش کنی.")
        if self.status == "approved":
            current_time = datetime.now().time()
            deadline_time = time(14, 0)
            if not self.print_date:
                if current_time < deadline_time:
                    self.print_date = date.today()
                else:
                    self.print_date = date.today() + timedelta(days=1)
        if self.content:
            self.word_count = len(self.content.split())
        else:
            self.word_count = 0

        rates = {

            'DonyaeEghtesad': 2500,
            'Hamshari': 2200,
            'Etelaat': 2000,
            'Iran': 1900,
            'JameJam': 1850,
            'Keyhan': 1800,
            'OstanEsfehan': 1100,
            'OstanFars': 1050,
            'OstanKhorasanRazavi': 1000,
            'OstanKhozestan': 950,
            'OstanAzarbayejanSharghi': 900,
        }
        each_word_price = rates.get(self.contracted_newspapers.title, 2500)
        self.total_price = each_word_price * self.word_count
        return super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} - {self.user.phone}"
