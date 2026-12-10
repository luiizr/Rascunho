from rest_framework import serializers

from dominio.models import Importancia, Periodo, Sugestao, Urgencia


class ItemDoAssistenteSerializer(serializers.Serializer):
    """
    Confere um item da resposta do assistente (UC03, passo 4). O formato
    estrito já evita a maioria dos erros, mas a API não confia nisso.
    """

    id = serializers.IntegerField()
    resultado = serializers.ChoiceField(choices=Sugestao.Resultado.choices)
    pergunta = serializers.CharField(max_length=500, allow_null=True, allow_blank=True)
    tipo = serializers.ChoiceField(choices=Sugestao.Tipo.choices, allow_null=True)
    proxima_acao = serializers.CharField(max_length=300, allow_null=True, allow_blank=True)
    subtarefas = serializers.ListField(
        child=serializers.CharField(max_length=300),
        max_length=10,
    )
    importancia = serializers.ChoiceField(choices=Importancia.choices, allow_null=True)
    urgencia = serializers.ChoiceField(choices=Urgencia.choices, allow_null=True)
    motivo = serializers.CharField(max_length=300, allow_null=True, allow_blank=True)
    periodo = serializers.ChoiceField(choices=Periodo.choices, allow_null=True)
    duracao_minutos = serializers.IntegerField(min_value=1, max_value=1440, allow_null=True)

    def validate(self, dados):
        if dados["resultado"] == Sugestao.Resultado.PRECISO_DE_VOCE:
            if not dados["pergunta"]:
                raise serializers.ValidationError("Pedido de ajuda sem pergunta.")
        elif not (dados["tipo"] and dados["proxima_acao"]):
            raise serializers.ValidationError("Sugestão sem tipo ou sem próxima ação.")
        return dados
