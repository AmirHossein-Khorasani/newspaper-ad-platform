from django.urls import path
from . import views
urlpatterns = [
    path("api/send/",views.ContactUsApi.as_view(),name="send"),
]