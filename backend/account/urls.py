from django.urls import path
from . import views

urlpatterns = [
    path("api/register/", views.RegisterUserApi.as_view(), name="register"),
    path("api/user/profile/", views.UserProfileApi.as_view(), name="user_profile"),
    path("api/token/", views.CustomTokenObtainPairView.as_view(), name="api-token"),
    path("api/token/refresh/", views.CustomTokenRefreshView.as_view(), name="api-token-refresh"),
    path("api/logout/", views.LogoutApi.as_view(), name="logout"),
]
