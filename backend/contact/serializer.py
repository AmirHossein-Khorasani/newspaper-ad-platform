from rest_framework import serializers

from contact.models import ContactUs


class ContactUsSerializer(serializers.ModelSerializer):
    title = serializers.CharField(min_length=5, error_messages={
        "blank": "عنوان نمیتواند خالی باشد",
        "required": "وارد کردن عنوان الزامی است !",
        "min_length": "تعداد حروف عنوان نباید کمتر از 5 حرف باشد!"
    })
    description = serializers.CharField(min_length=5, error_messages={
        "blank": "توضیحات نمیتواند خالی باشد",
        "required": "وارد کردن توضیحات الزامی است !",
        "min_length": "تعداد حروف توضیحات نباید کمتر از 5 حرف باشد!"
    })

    class Meta:
        model = ContactUs
        fields = [
            "title",
            "description"
        ]
