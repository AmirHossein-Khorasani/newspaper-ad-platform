from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializer import ContactUsSerializer


# Create your views here.
class ContactUsApi(generics.CreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = ContactUsSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
