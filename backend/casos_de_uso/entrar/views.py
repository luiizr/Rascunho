from django.contrib.auth import authenticate, login, logout
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect, ensure_csrf_cookie
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from nucleo.usuario import dados_do_usuario

from .serializers import CredenciaisSerializer


@api_view(["GET"])
@permission_classes([AllowAny])
@ensure_csrf_cookie
def csrf(request):
    """
    Garante que o navegador receba o cookie `csrftoken`.

    O front-end chama esta rota ao abrir e depois envia o valor do cookie
    no cabeçalho X-CSRFToken em todo POST, PUT, PATCH e DELETE.
    """
    return Response({"detalhe": "Cookie CSRF definido."})


# O Django REST Framework só confere o CSRF de quem já está logado. Como
# esta rota recebe pedidos de quem ainda não entrou, a conferência é
# ligada aqui de forma explícita.
@method_decorator(csrf_protect, name="dispatch")
class SessaoView(APIView):
    """GET diz quem está logado, POST entra e DELETE sai."""

    permission_classes = [AllowAny]
    throttle_scope = "entrar"

    def get_throttles(self):
        # Só as tentativas de entrar têm limite; consultar e sair, não.
        if self.request.method == "POST":
            return [ScopedRateThrottle()]
        return []

    def get(self, request):
        if not request.user.is_authenticated:
            return Response({"autenticado": False})
        return Response({"autenticado": True, "usuario": dados_do_usuario(request.user)})

    def post(self, request):
        credenciais = CredenciaisSerializer(data=request.data)
        credenciais.is_valid(raise_exception=True)

        usuario = authenticate(
            request,
            # No cadastro, o e-mail também vira o nome de usuário do Django.
            username=credenciais.validated_data["email"],
            password=credenciais.validated_data["senha"],
        )
        if usuario is None:
            # A mensagem não diz se o erro foi no usuário ou na senha.
            return Response(
                {"detalhe": "E-mail ou senha incorretos."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        login(request, usuario)
        return Response({"autenticado": True, "usuario": dados_do_usuario(usuario)})

    def delete(self, request):
        logout(request)
        return Response(status=status.HTTP_204_NO_CONTENT)
