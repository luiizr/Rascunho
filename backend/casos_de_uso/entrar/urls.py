from django.urls import path

from . import views

urlpatterns = [
    path("sessao/", views.SessaoView.as_view(), name="sessao"),
    path("sessao/csrf/", views.csrf, name="csrf"),
]
