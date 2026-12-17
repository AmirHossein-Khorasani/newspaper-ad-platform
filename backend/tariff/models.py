from django.core.validators import MinValueValidator
from django.db import models
from ad.models import ContractedNewspapers


# Create your models here.
class Tariff(models.Model):
    class FrameChoices(models.TextChoices):
        FRAME_2X2 = '2X2', "کادر 2 در 2"
        FRAME_3X3 = '3X3', "کادر 3 در 3"
        FRAME_4X4 = '4X4', "کادر 4 در 4"
        FRAME_5X5 = "5X5", "کادر 5 در 5"
        FRAME_6X6 = "6X6", "کادر 6 در 6"
        FRAME_7X7 = "7X7", "کادر 7 در 7"

    newspaper = models.ForeignKey(ContractedNewspapers, on_delete=models.CASCADE, related_name="tariffs")
    word_price = models.PositiveIntegerField(default=1000, validators=[MinValueValidator(1000)])
    frame = models.CharField(max_length=20, choices=FrameChoices.choices, default=FrameChoices.FRAME_2X2)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.word_price or self.word_price < 1000:
            self.word_price = 1000
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.newspaper.title}-{self.frame}-{self.word_price}"
