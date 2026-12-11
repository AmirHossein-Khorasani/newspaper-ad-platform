from django.contrib import admin
from django.contrib.auth import get_user_model
from .models import UserProfile

CustomUser = get_user_model()


# Register your models here.
@admin.register(CustomUser)
class CustomUserAdmin(admin.ModelAdmin):
    list_display = [
        "full_name",
        "username",
        "phone",
        "email"
    ]


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = [
        "user",
        "user_age",
        "user_address"
    ]
