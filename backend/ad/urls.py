from django.urls import path
from . import views

urlpatterns = [
    path("api/ad-categories/", views.AllAdCategoriesApi.as_view(), name="ad_categories"),
    path("api/ad-contracts/", views.AllContractedNewspapersApi.as_view(), name="ad_contracts"),
    path("api/create-ad/", views.AdApi.as_view(), name="create_ad"),
    path("api/orders/", views.OrdersAdApi.as_view(), name="orders"),
]
