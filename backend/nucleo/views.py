from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(["GET"])
@permission_classes([AllowAny])
def saude(request):
    """Responde se a API está no ar. Útil para testar o deploy e a ponte com o front."""
    return Response({"status": "ok"})
