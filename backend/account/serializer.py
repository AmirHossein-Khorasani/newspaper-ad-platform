from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from account.models import UserProfile

CustomUser = get_user_model()

from rest_framework.validators import UniqueValidator


class RegisterUserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    phone = serializers.CharField(
        validators=[
            UniqueValidator(
                queryset=CustomUser.objects.all(),
                message="این شماره تلفن قبلاً در سامانه ثبت شده است."
            )
        ]
    )

    username = serializers.CharField(
        validators=[
            UniqueValidator(
                queryset=CustomUser.objects.all(),
                message="این نام کاربری قبلاً در سامانه ثبت شده است."
            )
        ]
    )

    email = serializers.EmailField(
        validators=[
            UniqueValidator(
                queryset=CustomUser.objects.all(),
                message="این ایمیل قبلاً در سامانه ثبت شده است."
            )
        ]
    )

    class Meta:
        model = CustomUser
        fields = [
            "full_name",
            "phone",
            "username",
            "email",
            "password",
            "confirm_password"
        ]

    def validate(self, attrs):
        password = attrs.get("password")
        confirm_password = attrs.get("confirm_password")
        if confirm_password != password:
            raise serializers.ValidationError("Passwords don't match")
        attrs.pop("confirm_password")
        return attrs

    def create(self, validated_data):
        user = CustomUser.objects.create_user(**validated_data)
        profile = UserProfile(user=user)
        profile.save()
        return user


class CustomUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = [
            "full_name",
            "phone",
            "username",
            "email",
        ]


class UserProfileSerializer(serializers.ModelSerializer):
    user = CustomUserSerializer(read_only=True)

    class Meta:
        model = UserProfile
        fields = [
            "id",
            "user",
            "user_image",
            "user_age",
            "user_address"

        ]


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "username"
    default_error_messages = {
        "no_active_account": "لطفاً شماره تلفن یا ایمیل و رمز عبور خود را مجدداً وارد کنید."
    }
