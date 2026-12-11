from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractUser
from django.db import models


# Create your models here.
class CustomUserManager(BaseUserManager):
    def create_user(self, username, full_name, phone, password=None, **extra_fields):
        if not username:
            raise ValueError('Users must have an username')
        if not full_name:
            raise ValueError('Users must have a full name')
        if not phone:
            raise ValueError('Users must have a phone number')
        if extra_fields.get("email"):
            extra_fields["email"] = self.normalize_email(extra_fields.get("email"))
        user = self.model(username=username, phone=phone, full_name=full_name, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, username, phone, full_name, email, password, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True.')
        return self.create_user(username=username, full_name=full_name, phone=phone, email=email, password=password,
                                **extra_fields)


class CustomUser(AbstractUser):
    full_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=11, unique=True)
    email = models.EmailField(max_length=100, unique=True, null=True)
    USERNAME_FIELD = "phone"
    REQUIRED_FIELDS = [
        "username",
        "full_name",
        "email",

    ]
    objects = CustomUserManager()


class UserProfile(models.Model):
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name="profile")
    user_image = models.ImageField(upload_to="users/images/", null=True, blank=True)
    user_age = models.PositiveIntegerField(null=True, blank=True)
    user_address = models.TextField(blank=True, null=True)
