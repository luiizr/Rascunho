from rest_framework import serializers

from dominio.models import Habito, Tarefa


class TarefaSerializer(serializers.ModelSerializer):
    projeto = serializers.CharField(source="projeto.titulo", default=None, read_only=True)
    concluida = serializers.SerializerMethodField()

    class Meta:
        model = Tarefa
        fields = [
            "id",
            "titulo",
            "projeto",
            "importancia",
            "urgencia",
            "periodo",
            "duracao_minutos",
            "motivo",
            "concluida",
            "concluida_em",
        ]
        # Só o período muda por aqui (adiar, extensão 2a do UC05); a
        # conclusão tem rotas próprias.
        read_only_fields = [campo for campo in fields if campo != "periodo"]

    def get_concluida(self, tarefa):
        return tarefa.concluida_em is not None


class HabitoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Habito
        fields = ["id", "titulo", "motivo"]
