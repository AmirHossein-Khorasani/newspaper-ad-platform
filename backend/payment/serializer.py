from rest_framework import serializers

from ad.models import Ad
from payment.models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = [
            "id",
            "created_at",
            "status",
            "transaction_id",
            "total_price"
        ]
        read_only_fields = [
            "created_at",
            "status",
            "transaction_id",
            "total_price"
        ]

