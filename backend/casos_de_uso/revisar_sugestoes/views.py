from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from dominio.models import Habito, Ideia, Periodo, Projeto, Sugestao, Tarefa

from .serializers import AceiteSerializer, RespostaSerializer, SugestaoSerializer


def _sugestao_pendente(request, pk):
    # Filtrar pelo usuário faz a sugestão de outra pessoa responder 404.
    return get_object_or_404(
        Sugestao.objects.select_related("ideia"),
        pk=pk,
        ideia__usuario=request.user,
        situacao=Sugestao.Situacao.PENDENTE,
    )


def _criar_item(usuario, ideia, dados):
    """Cria o que a ideia virou (UC04, passo 3) e devolve um resumo."""
    tipo = dados["tipo"]

    if tipo == Sugestao.Tipo.ALGUM_DIA:
        ideia.situacao = Ideia.Situacao.ALGUM_DIA
        return {"tipo": tipo, "id": ideia.id}

    ideia.situacao = Ideia.Situacao.ORGANIZADA
    campos_da_tarefa = {
        "importancia": dados["importancia"],
        "urgencia": dados["urgencia"],
        "periodo": dados["periodo"] or Periodo.SEM_DATA,
        "duracao_minutos": dados["duracao_minutos"],
        "motivo": dados["motivo"],
    }

    if tipo == Sugestao.Tipo.TAREFA:
        tarefa = Tarefa.objects.create(
            usuario=usuario,
            titulo=dados["proxima_acao"],
            ideia_de_origem=ideia,
            **campos_da_tarefa,
        )
        return {"tipo": tipo, "id": tarefa.id}

    if tipo == Sugestao.Tipo.PROJETO:
        projeto = Projeto.objects.create(
            usuario=usuario,
            titulo=ideia.texto[:300],
            motivo=dados["motivo"],
            ideia_de_origem=ideia,
        )
        # A próxima ação recebe o período e a prioridade sugeridos; as
        # outras etapas ficam sem data, para não lotar o dia.
        Tarefa.objects.create(
            usuario=usuario,
            titulo=dados["proxima_acao"],
            projeto=projeto,
            ideia_de_origem=ideia,
            **campos_da_tarefa,
        )
        Tarefa.objects.bulk_create(
            Tarefa(usuario=usuario, titulo=etapa, projeto=projeto, ideia_de_origem=ideia)
            for etapa in dados["subtarefas"]
        )
        return {"tipo": tipo, "id": projeto.id}

    habito = Habito.objects.create(
        usuario=usuario,
        titulo=dados["proxima_acao"],
        motivo=dados["motivo"],
        ideia_de_origem=ideia,
    )
    return {"tipo": tipo, "id": habito.id}


class SugestoesView(generics.ListAPIView):
    """GET lista as sugestões e perguntas que esperam revisão."""

    serializer_class = SugestaoSerializer

    def get_queryset(self):
        return Sugestao.objects.select_related("ideia").filter(
            ideia__usuario=self.request.user,
            situacao=Sugestao.Situacao.PENDENTE,
        )


class AceitarView(APIView):
    """POST aceita a sugestão, com ou sem edições, e cria o item."""

    def post(self, request, pk):
        sugestao = _sugestao_pendente(request, pk)
        aceite = AceiteSerializer(data=request.data, context={"sugestao": sugestao})
        aceite.is_valid(raise_exception=True)

        with transaction.atomic():
            ideia = sugestao.ideia
            criado = _criar_item(request.user, ideia, aceite.validated_data)
            ideia.save(update_fields=["situacao"])
            sugestao.situacao = Sugestao.Situacao.ACEITA
            sugestao.save(update_fields=["situacao"])

        return Response(criado, status=status.HTTP_201_CREATED)


class RecusarView(APIView):
    """POST recusa a sugestão: a ideia volta a ficar não organizada (2b)."""

    def post(self, request, pk):
        sugestao = _sugestao_pendente(request, pk)
        with transaction.atomic():
            sugestao.situacao = Sugestao.Situacao.RECUSADA
            sugestao.save(update_fields=["situacao"])
            sugestao.ideia.situacao = Ideia.Situacao.NAO_ORGANIZADA
            sugestao.ideia.save(update_fields=["situacao"])
        return Response(status=status.HTTP_204_NO_CONTENT)


class ResponderView(APIView):
    """
    POST responde a um "preciso de você" (1a1). A ideia volta para a fila do
    assistente, agora com a resposta junto.
    """

    def post(self, request, pk):
        sugestao = _sugestao_pendente(request, pk)
        if sugestao.resultado != Sugestao.Resultado.PRECISO_DE_VOCE:
            return Response(
                {"detalhe": "Esta sugestão não tem pergunta para responder."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        resposta = RespostaSerializer(data=request.data)
        resposta.is_valid(raise_exception=True)

        with transaction.atomic():
            sugestao.situacao = Sugestao.Situacao.RESPONDIDA
            sugestao.save(update_fields=["situacao"])
            ideia = sugestao.ideia
            ideia.resposta = resposta.validated_data["resposta"]
            ideia.situacao = Ideia.Situacao.NAO_ORGANIZADA
            ideia.save(update_fields=["resposta", "situacao"])
        return Response(status=status.HTTP_204_NO_CONTENT)
