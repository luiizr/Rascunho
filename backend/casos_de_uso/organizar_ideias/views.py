from django.db import transaction
from rest_framework import status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from dominio.models import Ideia, Sugestao
from nucleo.assistente import AssistenteIndisponivel, pedir_organizacao

from .serializers import ItemDoAssistenteSerializer

# Ideias por pedido. O plano gratuito do Groq limita os tokens por minuto
# (referência 17 do escopo), e cada ideia pode ter até 1.000 caracteres.
LIMITE_POR_PEDIDO = 10

# Usada quando a resposta do assistente para uma ideia vem fora do
# formato (UC03, extensão 4a). Nada é inventado no lugar.
PERGUNTA_PADRAO = "Não consegui entender esta ideia. Pode explicar um pouco mais?"


def _sugestao_a_partir_do_item(ideia, item, servico):
    if item["resultado"] == Sugestao.Resultado.PRECISO_DE_VOCE:
        return Sugestao(
            ideia=ideia,
            resultado=Sugestao.Resultado.PRECISO_DE_VOCE,
            pergunta=item["pergunta"],
            servico=servico,
        )
    return Sugestao(
        ideia=ideia,
        resultado=Sugestao.Resultado.SUGESTAO,
        tipo=item["tipo"],
        proxima_acao=item["proxima_acao"],
        subtarefas=item["subtarefas"] if item["tipo"] == Sugestao.Tipo.PROJETO else [],
        importancia=item["importancia"] or "",
        urgencia=item["urgencia"] or "",
        periodo=item["periodo"] or "",
        duracao_minutos=item["duracao_minutos"],
        motivo=item["motivo"] or "",
        servico=servico,
    )


class OrganizarView(APIView):
    """POST manda as ideias não organizadas para o assistente."""

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "organizar"

    def post(self, request):
        # As mais antigas primeiro: são as que esperam há mais tempo.
        ideias = list(
            Ideia.objects.filter(
                usuario=request.user,
                situacao=Ideia.Situacao.NAO_ORGANIZADA,
            ).order_by("criada_em")[:LIMITE_POR_PEDIDO]
        )
        if not ideias:
            return Response(
                {"detalhe": "Não há ideias para organizar."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        enviadas = []
        for ideia in ideias:
            dados = {"id": ideia.id, "texto": ideia.texto}
            if ideia.resposta:
                dados["resposta"] = ideia.resposta
            enviadas.append(dados)

        try:
            servico, itens = pedir_organizacao(enviadas)
        except AssistenteIndisponivel:
            return Response(
                {"detalhe": "O assistente está indisponível agora. Suas ideias continuam guardadas."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        # Só vale o primeiro item válido de cada ideia enviada; ids
        # desconhecidos são ignorados.
        validos = {}
        for item in itens:
            conferido = ItemDoAssistenteSerializer(data=item)
            if conferido.is_valid():
                validos.setdefault(conferido.validated_data["id"], conferido.validated_data)

        with transaction.atomic():
            sugestoes = []
            for ideia in ideias:
                item = validos.get(ideia.id)
                if item:
                    sugestoes.append(_sugestao_a_partir_do_item(ideia, item, servico))
                else:
                    sugestoes.append(
                        Sugestao(
                            ideia=ideia,
                            resultado=Sugestao.Resultado.PRECISO_DE_VOCE,
                            pergunta=PERGUNTA_PADRAO,
                            servico=servico,
                        )
                    )
                ideia.situacao = Ideia.Situacao.EM_REVISAO
            Sugestao.objects.bulk_create(sugestoes)
            Ideia.objects.bulk_update(ideias, ["situacao"])

        perguntas = sum(1 for s in sugestoes if s.resultado == Sugestao.Resultado.PRECISO_DE_VOCE)
        return Response(
            {
                "sugestoes": len(sugestoes) - perguntas,
                "perguntas": perguntas,
                "restantes": Ideia.objects.filter(
                    usuario=request.user,
                    situacao=Ideia.Situacao.NAO_ORGANIZADA,
                ).count(),
            },
            status=status.HTTP_201_CREATED,
        )
