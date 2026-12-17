from django.urls import path, include
from . import views
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register("api/register", views.RegisterUserApiViewSet, basename="register")
router.register("api/user/profile", views.UserProfileViewSet, basename="user")
urlpatterns = [

    path("", include(router.urls)),
    path("api/token/", views.CustomTokenObtainPairView.as_view(), name="api-token"),
    path("api/token/refresh/", views.CustomTokenRefreshView.as_view(), name="api-token-refresh"),
    path("api/logout/", views.LogoutApi.as_view(), name="logout"),
]
