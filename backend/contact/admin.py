from django.contrib import admin
from .models import ContactUs


# Register your models here.
@admin.register(ContactUs)
class ContactUsAdmin(admin.ModelAdmin):
    list_display = [
        "title",
        "user",
        "show_title"
    ]
