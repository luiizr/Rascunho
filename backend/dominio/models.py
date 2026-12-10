from django.conf import settings
from django.db import models


class Importancia(models.TextChoices):
    ALTA = "alta", "Alta"
    MEDIA = "media", "Média"
    BAIXA = "baixa", "Baixa"


class Urgencia(models.TextChoices):
    URGENTE = "urgente", "Urgente"
    NAO_URGENTE = "nao_urgente", "Não urgente"


class Periodo(models.TextChoices):
    HOJE = "hoje", "Hoje"
    ESTA_SEMANA = "esta_semana", "Esta semana"
    PROXIMA_SEMANA = "proxima_semana", "Próxima semana"
    SEM_DATA = "sem_data", "Sem data"


class Ideia(models.Model):
    """Texto capturado pelo usuário (UC02), antes e depois de organizado."""

    class Situacao(models.TextChoices):
        NAO_ORGANIZADA = "nao_organizada", "Não organizada"
        # Já foi para o assistente e espera a revisão do usuário (UC04).
        EM_REVISAO = "em_revisao", "Em revisão"
        # Virou tarefa, projeto ou hábito.
        ORGANIZADA = "organizada", "Organizada"
        # Fica guardada no banco de ideias (UC09).
        ALGUM_DIA = "algum_dia", "Algum dia"

    usuario = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="ideias",
    )
    texto = models.CharField(max_length=1000)
    situacao = models.CharField(
        max_length=20,
        choices=Situacao.choices,
        default=Situacao.NAO_ORGANIZADA,
    )
    # Resposta do usuário a um "preciso de você" (UC04, extensão 1a1). Vai
    # junto com a ideia na próxima vez que ela for para o assistente.
    resposta = models.CharField(max_length=1000, blank=True)
    criada_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-criada_em"]
        indexes = [models.Index(fields=["usuario", "situacao", "-criada_em"])]

    def __str__(self):
        return self.texto[:50]


class Sugestao(models.Model):
    """
    O que o assistente propôs para uma ideia (UC03). Nada vira tarefa,
    projeto ou hábito antes de o usuário aceitar (UC04).
    """

    class Resultado(models.TextChoices):
        SUGESTAO = "sugestao", "Sugestão"
        PRECISO_DE_VOCE = "preciso_de_voce", "Preciso de você"

    class Tipo(models.TextChoices):
        TAREFA = "tarefa", "Tarefa"
        PROJETO = "projeto", "Projeto"
        HABITO = "habito", "Hábito"
        ALGUM_DIA = "algum_dia", "Algum dia"

    class Situacao(models.TextChoices):
        PENDENTE = "pendente", "Pendente"
        ACEITA = "aceita", "Aceita"
        RECUSADA = "recusada", "Recusada"
        RESPONDIDA = "respondida", "Respondida"

    ideia = models.ForeignKey(Ideia, on_delete=models.CASCADE, related_name="sugestoes")
    resultado = models.CharField(max_length=20, choices=Resultado.choices)
    pergunta = models.CharField(max_length=500, blank=True)
    tipo = models.CharField(max_length=20, choices=Tipo.choices, blank=True)
    proxima_acao = models.CharField(max_length=300, blank=True)
    subtarefas = models.JSONField(default=list, blank=True)
    importancia = models.CharField(max_length=10, choices=Importancia.choices, blank=True)
    urgencia = models.CharField(max_length=20, choices=Urgencia.choices, blank=True)
    periodo = models.CharField(max_length=20, choices=Periodo.choices, blank=True)
    duracao_minutos = models.PositiveSmallIntegerField(null=True, blank=True)
    # Por que a tarefa importa, mostrado na tela do dia (seção 3 do escopo).
    motivo = models.CharField(max_length=300, blank=True)
    # Qual serviço respondeu ("groq" ou "gemini"), para saber de onde veio.
    servico = models.CharField(max_length=20, blank=True)
    situacao = models.CharField(
        max_length=20,
        choices=Situacao.choices,
        default=Situacao.PENDENTE,
    )
    criada_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["criada_em"]


class Projeto(models.Model):
    """Resultado com várias etapas; cada etapa é uma tarefa."""

    usuario = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="projetos",
    )
    titulo = models.CharField(max_length=300)
    motivo = models.CharField(max_length=300, blank=True)
    ideia_de_origem = models.ForeignKey(Ideia, on_delete=models.SET_NULL, null=True, blank=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo


class Tarefa(models.Model):
    usuario = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="tarefas",
    )
    titulo = models.CharField(max_length=300)
    projeto = models.ForeignKey(
        Projeto,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="tarefas",
    )
    importancia = models.CharField(max_length=10, choices=Importancia.choices, blank=True)
    urgencia = models.CharField(max_length=20, choices=Urgencia.choices, blank=True)
    periodo = models.CharField(
        max_length=20,
        choices=Periodo.choices,
        default=Periodo.SEM_DATA,
    )
    duracao_minutos = models.PositiveSmallIntegerField(null=True, blank=True)
    motivo = models.CharField(max_length=300, blank=True)
    ideia_de_origem = models.ForeignKey(Ideia, on_delete=models.SET_NULL, null=True, blank=True)
    concluida_em = models.DateTimeField(null=True, blank=True)
    criada_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["criada_em"]

    def __str__(self):
        return self.titulo


class Habito(models.Model):
    """Hábito ou tarefa recorrente (UC07). A frequência é definida lá."""

    usuario = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="habitos",
    )
    titulo = models.CharField(max_length=300)
    motivo = models.CharField(max_length=300, blank=True)
    ideia_de_origem = models.ForeignKey(Ideia, on_delete=models.SET_NULL, null=True, blank=True)
    arquivado = models.BooleanField(default=False)
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titulo
