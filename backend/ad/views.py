from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import AdType, ContractedNewspapers, Ad
from .serializer import AllAdCategoriesSerializer, AllContractedNewspapersSerializer, AdSerializer


# Create your views here.
class AllAdCategoriesApi(generics.ListAPIView):
    def get_queryset(self):
        active_categories = AdType.objects.filter(is_active=True)
        return active_categories

    serializer_class = AllAdCategoriesSerializer


class AllContractedNewspapersApi(generics.ListAPIView):
    def get_queryset(self):
        active_contracted_newspaper = ContractedNewspapers.objects.filter(is_active=True)
        return active_contracted_newspaper

    serializer_class = AllContractedNewspapersSerializer


class AdApi(generics.CreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = AdSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class OrdersAdApi(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request: Request):
        ads = Ad.objects.select_related("contracted_newspapers", "ad_type").filter(user=request.user, is_locked=True)
        serializer = AdSerializer(ads, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
