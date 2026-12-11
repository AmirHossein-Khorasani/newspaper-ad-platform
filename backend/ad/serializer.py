from datetime import datetime, time, date, timedelta

import jdatetime
from rest_framework import serializers
from .models import AdType, ContractedNewspapers, Ad


class AllAdCategoriesSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdType
        fields = [
            "id",
            "title",
            "slug",
            "description",
            "key_word"
        ]


class AllContractedNewspapersSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContractedNewspapers
        fields = [
            "id",
            "title",
            "key_word"
        ]


class AdSerializer(serializers.ModelSerializer):
    contracted_newspapers = serializers.SlugRelatedField(slug_field="title",queryset=ContractedNewspapers.objects.all())
    ad_type = serializers.SlugRelatedField(slug_field="title", queryset=AdType.objects.all())
    word_count = serializers.IntegerField(read_only=True)
    total_price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        read_only=True
    )
    class Meta:
        model = Ad
        fields = [
            "id",
            "contracted_newspapers",
            "ad_type",
            "title",
            "content",
            "image",
            "print_date",
            "word_count",
            "total_price",
            "status",
        ]
        read_only_fields = ['status']

    def validate_print_date(self, value):

        if value:
            current_time = datetime.now().time()
            deadline_time = time(14, 0)

            if current_time < deadline_time:
                min_allowed_date = date.today()
            else:
                min_allowed_date = date.today() + timedelta(days=1)

            if value < min_allowed_date:
                raise serializers.ValidationError(
                    "تاریخ انتخاب شده معتبر نیست. مهلت ثبت آگهی برای این تاریخ به پایان رسیده است."
                )

        return value
