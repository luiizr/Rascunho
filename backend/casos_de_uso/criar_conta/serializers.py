from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as ErroDoDjango
from rest_framework import serializers

Usuario = get_user_model()


class NovaContaSerializer(serializers.Serializer):
    nome = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    senha = serializers.CharField(max_length=128, trim_whitespace=False, write_only=True)

    def validate_email(self, valor):
        email = valor.lower()
        if Usuario.objects.filter(username=email).exists():
            raise serializers.ValidationError("Já existe uma conta com este e-mail.")
        return email

    def validate(self, dados):
        # As regras de senha do Django (AUTH_PASSWORD_VALIDATORS) comparam a
        # senha com o nome e o e-mail, por isso a conta ainda não salva entra
        # na validação.
        candidato = Usuario(username=dados["email"], email=dados["email"], first_name=dados["nome"])
        try:
            validate_password(dados["senha"], user=candidato)
        except ErroDoDjango as erro:
            raise serializers.ValidationError({"senha": list(erro.messages)})
        return dados

    def create(self, dados):
        # O e-mail também é o nome de usuário do Django, que é o campo usado
        # para entrar (UC01).
        return Usuario.objects.create_user(
            username=dados["email"],
            email=dados["email"],
            password=dados["senha"],
            first_name=dados["nome"],
        )
