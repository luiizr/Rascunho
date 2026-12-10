from django.urls import path

from . import views

urlpatterns = [
    path("organizacoes/", views.OrganizarView.as_view(), name="organizacoes"),
]
