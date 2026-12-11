from django.db.models import Case, IntegerField, Q, Value, When
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from dominio.models import Habito, Importancia, Tarefa, Urgencia

from .serializers import HabitoSerializer, TarefaSerializer

# Ordem do cenário principal do UC05: importância primeiro, depois urgência.
# Tarefas sem importância definida vão para o fim.
_ORDEM_DA_IMPORTANCIA = Case(
    When(importancia=Importancia.ALTA, then=Value(0)),
    When(importancia=Importancia.MEDIA, then=Value(1)),
    When(importancia=Importancia.BAIXA, then=Value(2)),
    default=Value(3),
    output_field=IntegerField(),
)
_ORDEM_DA_URGENCIA = Case(
    When(urgencia=Urgencia.URGENTE, then=Value(0)),
    default=Value(1),
    output_field=IntegerField(),
)


def _tarefas_do_usuario(request):
    return Tarefa.objects.filter(usuario=request.user).select_related("projeto")


class TarefasView(generics.ListAPIView):
    """
    GET lista as tarefas pendentes do usuário, de todos os períodos, e as
    que ele concluiu hoje (para o progresso do dia). O app separa por
    período nos filtros da tela.
    """

    serializer_class = TarefaSerializer

    def get_queryset(self):
        hoje = timezone.localdate()
        return (
            _tarefas_do_usuario(self.request)
            .filter(Q(concluida_em__isnull=True) | Q(concluida_em__date=hoje))
            .order_by(_ORDEM_DA_IMPORTANCIA, _ORDEM_DA_URGENCIA, "criada_em")
        )


class TarefaView(generics.UpdateAPIView):
    """PATCH muda o período da tarefa: adiar ou trazer para hoje (extensão 2a)."""

    serializer_class = TarefaSerializer
    http_method_names = ["patch"]

    def get_queryset(self):
        return _tarefas_do_usuario(self.request)


class ConcluirView(APIView):
    """POST marca a tarefa como concluída agora (passo 3)."""

    def post(self, request, pk):
        tarefa = get_object_or_404(_tarefas_do_usuario(request), pk=pk)
        if tarefa.concluida_em is None:
            tarefa.concluida_em = timezone.now()
            tarefa.save(update_fields=["concluida_em"])
        return Response(TarefaSerializer(tarefa).data)


class DesfazerConclusaoView(APIView):
    """POST desfaz uma conclusão marcada por engano (extensão 2c)."""

    def post(self, request, pk):
        tarefa = get_object_or_404(_tarefas_do_usuario(request), pk=pk)
        tarefa.concluida_em = None
        tarefa.save(update_fields=["concluida_em"])
        return Response(TarefaSerializer(tarefa).data)


class HabitosView(generics.ListAPIView):
    """
    GET lista os hábitos ativos. Por enquanto só para consulta: marcar o
    hábito do dia é o UC07.
    """

    serializer_class = HabitoSerializer

    def get_queryset(self):
        return Habito.objects.filter(usuario=self.request.user, arquivado=False).order_by("criado_em")
