from django.contrib import admin

from .models import Habito, Ideia, Projeto, Sugestao, Tarefa


@admin.register(Ideia)
class IdeiaAdmin(admin.ModelAdmin):
    list_display = ["texto", "usuario", "situacao", "criada_em"]
    list_filter = ["situacao"]


@admin.register(Sugestao)
class SugestaoAdmin(admin.ModelAdmin):
    list_display = ["ideia", "resultado", "tipo", "situacao", "servico", "criada_em"]
    list_filter = ["resultado", "situacao", "servico"]


admin.site.register(Projeto)
admin.site.register(Tarefa)
admin.site.register(Habito)
