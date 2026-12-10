from django.apps import AppConfig


class NucleoConfig(AppConfig):
    """Peças compartilhadas por toda a API: rota de saúde e middlewares."""

    name = "nucleo"
    verbose_name = "Núcleo"
