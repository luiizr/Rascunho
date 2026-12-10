from rest_framework import serializers


class CredenciaisSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=150)
    senha = serializers.CharField(max_length=128, trim_whitespace=False)

    def validate_email(self, valor):
        # O e-mail é guardado em minúsculas no cadastro (UC13).
        return valor.lower()
