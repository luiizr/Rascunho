from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("nucleo.urls")),
    # Um include por caso de uso (veja docs/casos-de-uso/).
    path("api/", include("casos_de_uso.entrar.urls")),
]
