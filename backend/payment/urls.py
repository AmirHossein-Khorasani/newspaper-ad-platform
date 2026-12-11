from django.urls import path
from . import views
urlpatterns = [
    path("api/payment/",views.PaymentApi.as_view(),name="payment"),
]


