from rest_framework import generics

from dominio.models import Ideia

from .serializers import IdeiaSerializer

# A tela de captura mostra só as ideias mais recentes.
LIMITE_DE_RECENTES = 50


class IdeiasView(generics.ListCreateAPIView):
    """
    GET lista as ideias não organizadas do usuário, das mais novas para as
    mais antigas. POST guarda uma ideia nova.
    """

    serializer_class = IdeiaSerializer

    def get_queryset(self):
        return Ideia.objects.filter(
            usuario=self.request.user,
            situacao=Ideia.Situacao.NAO_ORGANIZADA,
        )[:LIMITE_DE_RECENTES]

    def perform_create(self, serializer):
        serializer.save(usuario=self.request.user)


class IdeiaView(generics.DestroyAPIView):
    """DELETE apaga uma ideia digitada errado (extensão 5a do UC02)."""

    serializer_class = IdeiaSerializer

    def get_queryset(self):
        # Filtrar pelo usuário faz a ideia de outra pessoa responder 404.
        return Ideia.objects.filter(usuario=self.request.user)
