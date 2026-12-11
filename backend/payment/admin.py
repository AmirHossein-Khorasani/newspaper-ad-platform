from django.contrib import admin
from .models import Payment


# Register your models here.
@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = [
        "ad",
        "created_at",
        "total_price",
        "status",
        "transaction_id",

    ]
