from django.urls import path

from . import views

urlpatterns = [
    path("ideias/", views.IdeiasView.as_view(), name="ideias"),
    path("ideias/<int:pk>/", views.IdeiaView.as_view(), name="ideia"),
]
