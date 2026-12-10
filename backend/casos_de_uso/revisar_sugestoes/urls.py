from django.urls import path

from . import views

urlpatterns = [
    path("sugestoes/", views.SugestoesView.as_view(), name="sugestoes"),
    path("sugestoes/<int:pk>/aceitar/", views.AceitarView.as_view(), name="aceitar-sugestao"),
    path("sugestoes/<int:pk>/recusar/", views.RecusarView.as_view(), name="recusar-sugestao"),
    path("sugestoes/<int:pk>/responder/", views.ResponderView.as_view(), name="responder-sugestao"),
]
