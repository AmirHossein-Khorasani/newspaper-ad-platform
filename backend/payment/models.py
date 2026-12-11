from django.db import models
from ad.models import Ad


# Create your models here.
class Payment(models.Model):
    ad = models.OneToOneField(Ad, on_delete=models.CASCADE, related_name="payment")
    created_at = models.DateTimeField(auto_now_add=True)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)

    STATUS_CHOICES = (
        ('pending', 'در انتظار پرداخت'),
        ('successful', 'پرداخت موفق'),
        ('failed', 'پرداخت ناموفق'),
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    transaction_id = models.CharField(max_length=100, blank=True, null=True)

    def save(self, *args, **kwargs):
        if not self.pk:
            self.total_price = self.ad.total_price

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.ad.user} - {self.status}"
