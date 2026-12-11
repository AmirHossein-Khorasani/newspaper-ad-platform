from django.contrib.auth import get_user_model
from django.db import models

# Create your models here.
CustomUser = get_user_model()


class ContactUs(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name="contact_us")
    title = models.CharField(max_length=100)
    description = models.TextField()

    def __str__(self):
        return self.title[:30]
    @property
    def show_title(self):
        return self.title[:30]

