from django.contrib import admin
from .models import AdType, ContractedNewspapers, Ad


# Register your models here.
@admin.register(AdType)
class AdTypeAdmin(admin.ModelAdmin):
    list_display = [
        "title",
        "slug",
        "is_active",
        "key_word",
    ]


@admin.register(ContractedNewspapers)
class ContractedNewspapersAdmin(admin.ModelAdmin):
    list_display = [
        "title",
        "scope",
        "key_word"
    ]


@admin.register(Ad)
class AdAdmin(admin.ModelAdmin):
    list_display = [
        "user",
        "title",
        "content",
        "contracted_newspapers",
        "print_date",
        "total_price"

    ]
