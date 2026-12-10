from rest_framework import serializers


class CredenciaisSerializer(serializers.Serializer):
    usuario = serializers.CharField(max_length=150)
    senha = serializers.CharField(max_length=128, trim_whitespace=False)
