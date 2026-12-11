from rest_framework import serializers

from dominio.models import Ideia


class IdeiaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ideia
        # "resposta" é o que a pessoa respondeu a um "preciso de você" (UC04);
        # a captura usa para mostrar que a ideia está pronta para reorganizar.
        fields = ["id", "texto", "situacao", "resposta", "criada_em"]
        read_only_fields = ["id", "situacao", "resposta", "criada_em"]
