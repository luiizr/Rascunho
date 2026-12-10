from django.contrib.auth import login
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from nucleo.usuario import dados_do_usuario

from .serializers import NovaContaSerializer


# Quem está se cadastrando ainda não tem sessão, então a conferência de
# CSRF é ligada de forma explícita, como na rota de entrar (UC01).
@method_decorator(csrf_protect, name="dispatch")
class ContasView(APIView):
    """POST cria a conta e já abre a sessão."""

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "criar_conta"

    def post(self, request):
        nova_conta = NovaContaSerializer(data=request.data)
        nova_conta.is_valid(raise_exception=True)
        usuario = nova_conta.save()

        login(request, usuario, backend="django.contrib.auth.backends.ModelBackend")
        return Response(
            {"autenticado": True, "usuario": dados_do_usuario(usuario)},
            status=status.HTTP_201_CREATED,
        )
