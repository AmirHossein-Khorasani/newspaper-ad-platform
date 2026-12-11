from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from ad.models import Ad
from payment.models import Payment
from payment.serializer import PaymentSerializer


# Create your views here.
class PaymentApi(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request: Request):
        try:
            ad = Ad.objects.get(user=request.user, is_locked=False)
        except Ad.DoesNotExist:
            return Response({"error": "لطفا ابتدا اگهی ایی را ثبت کنید"}, status=status.HTTP_400_BAD_REQUEST)
        serializer = PaymentSerializer(data=request.data)
        if serializer.is_valid():

            if hasattr(ad, 'payment'):
                return Response(
                    {"error": "این آگهی قبلا پرداخت شده است"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            ad.status = "approved"
            ad.is_locked = True
            ad.save(update_fields=["status", "is_locked", "print_date"])
            serializer.save(ad=ad)
            payment = Payment.objects.get(ad=ad)
            payment.status = "successful"
            payment.save(update_fields=["status"])
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
