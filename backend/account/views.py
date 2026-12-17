from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework import viewsets
from .models import UserProfile
from .serializer import RegisterUserSerializer, CustomTokenObtainPairSerializer, UserProfileSerializer

# Create your views here.
CustomUser = get_user_model()


class RegisterUserApiViewSet(viewsets.ModelViewSet):
    serializer_class = RegisterUserSerializer
    queryset = CustomUser.objects.all()


class UserProfileViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = UserProfileSerializer
    queryset = CustomUser.objects.all()

    def get_object(self):
        profile = (UserProfile.objects.select_related("user")
                   .only("user__full_name", "user__phone", "user__username", "user__email")
                   .get(user=self.request.user))
        return profile



class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

    def post(self, request: Request, *args, **kwargs) -> Response:
        response = super().post(request, *args, **kwargs)
        if response.status_code == 200:
            refresh_token = response.data.get('refresh')
            response.set_cookie("refresh_token", refresh_token,
                                max_age=settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"].total_seconds(), httponly=True,
                                secure=False, samesite="Lax")
            response.data.pop("refresh", None)
        return response


class CustomTokenRefreshView(TokenRefreshView):
    def post(self, request: Request, *args, **kwargs) -> Response:
        refresh_token = request.COOKIES.get("refresh_token")
        if refresh_token:
            request.data["refresh"] = refresh_token
        return super().post(request, *args, **kwargs)


class LogoutApi(APIView):
    def post(self, request: Request, *args, **kwargs) -> Response:
        response = Response("Logged out", status=status.HTTP_200_OK)
        refresh_token = request.COOKIES.get("refresh_token")
        if refresh_token:
            response.delete_cookie("refresh_token")
        return response
