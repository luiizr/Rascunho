from rest_framework import serializers

from dominio.models import Ideia


class IdeiaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ideia
        fields = ["id", "texto", "situacao", "criada_em"]
        read_only_fields = ["id", "situacao", "criada_em"]
