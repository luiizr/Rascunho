from rest_framework import serializers

from dominio.models import Importancia, Periodo, Sugestao, Urgencia


class SugestaoSerializer(serializers.ModelSerializer):
    ideia = serializers.SerializerMethodField()

    class Meta:
        model = Sugestao
        fields = [
            "id",
            "ideia",
            "resultado",
            "pergunta",
            "tipo",
            "proxima_acao",
            "subtarefas",
            "importancia",
            "urgencia",
            "periodo",
            "duracao_minutos",
            "motivo",
        ]

    def get_ideia(self, sugestao):
        return {
            "id": sugestao.ideia_id,
            "texto": sugestao.ideia.texto,
            "resposta": sugestao.ideia.resposta,
        }


class AceiteSerializer(serializers.Serializer):
    """
    Campos que o usuário pode mudar antes de aceitar (UC04, extensão 2a) ou
    preencher sozinho no lugar de responder à pergunta (extensão 1a2). O que
    não vier no pedido fica como o assistente sugeriu.
    """

    tipo = serializers.ChoiceField(choices=Sugestao.Tipo.choices, required=False)
    proxima_acao = serializers.CharField(max_length=300, required=False)
    subtarefas = serializers.ListField(
        child=serializers.CharField(max_length=300),
        max_length=20,
        required=False,
    )
    importancia = serializers.ChoiceField(choices=Importancia.choices, required=False, allow_blank=True)
    urgencia = serializers.ChoiceField(choices=Urgencia.choices, required=False, allow_blank=True)
    periodo = serializers.ChoiceField(choices=Periodo.choices, required=False, allow_blank=True)
    duracao_minutos = serializers.IntegerField(min_value=1, max_value=1440, required=False, allow_null=True)
    motivo = serializers.CharField(max_length=300, required=False, allow_blank=True)

    def validate(self, dados):
        sugestao = self.context["sugestao"]
        final = {campo: dados.get(campo, getattr(sugestao, campo)) for campo in self.fields}
        if not final["tipo"]:
            raise serializers.ValidationError({"tipo": ["Escolha o que esta ideia vai virar."]})
        if final["tipo"] != Sugestao.Tipo.ALGUM_DIA and not final["proxima_acao"]:
            raise serializers.ValidationError({"proxima_acao": ["Escreva a próxima ação."]})
        return final


class RespostaSerializer(serializers.Serializer):
    resposta = serializers.CharField(max_length=1000)
