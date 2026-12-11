"""
Configurações do Django para a API do Rascunho.

Tudo que muda entre desenvolvimento e produção vem de variáveis de
ambiente (veja .env.example). Em produção, essas variáveis são
cadastradas no painel da Vercel.
"""
import os
from pathlib import Path

import dj_database_url
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

# Carrega o arquivo .env em desenvolvimento. Em produção ele não existe
# e as variáveis já estão definidas no ambiente.
load_dotenv(BASE_DIR / ".env")


def lista_do_ambiente(nome: str, padrao: str = "") -> list[str]:
    """Lê uma variável de ambiente separada por vírgulas e devolve uma lista."""
    valor = os.environ.get(nome, padrao)
    return [item.strip() for item in valor.split(",") if item.strip()]


# ---------------------------------------------------------------------------
# Segurança
# ---------------------------------------------------------------------------
DEBUG = os.environ.get("DJANGO_DEBUG", "0") == "1"

SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "")
if not SECRET_KEY:
    if DEBUG:
        SECRET_KEY = "chave-apenas-para-desenvolvimento-local"
    else:
        raise RuntimeError("Defina a variável de ambiente DJANGO_SECRET_KEY.")

ALLOWED_HOSTS = lista_do_ambiente("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1")

# O front-end fica em outro projeto da Vercel e repassa /api/* para cá.
# O navegador envia o cabeçalho Origin com o domínio do front, então ele
# precisa estar nesta lista para o Django aceitar POST, PUT e DELETE.
CSRF_TRUSTED_ORIGINS = lista_do_ambiente("DJANGO_CSRF_TRUSTED_ORIGINS")

# A Vercel termina o HTTPS e avisa o protocolo original neste cabeçalho.
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

if not DEBUG:
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True

# ---------------------------------------------------------------------------
# Aplicações
# ---------------------------------------------------------------------------
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "nucleo",
    "dominio",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
    "nucleo.middleware.SemCacheNaApiMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

# ---------------------------------------------------------------------------
# Banco de dados
# ---------------------------------------------------------------------------
# Duas URLs, uma por ambiente:
# - DATABASE_URL: no computador, o Postgres local; na Vercel, a URL
#   "pooled" do Neon, cadastrada no painel do projeto.
# - DATABASE_URL_PRODUCAO: só no .env local, com a conexão direta do
#   Neon. É usada quando USAR_BANCO_DE_PRODUCAO=1, por exemplo para rodar
#   as migrations em produção a partir deste computador.
# Sem nenhuma das duas, usa um SQLite local.
USAR_BANCO_DE_PRODUCAO = os.environ.get("USAR_BANCO_DE_PRODUCAO", "0") == "1"
if USAR_BANCO_DE_PRODUCAO and not os.environ.get("DATABASE_URL_PRODUCAO"):
    raise RuntimeError("USAR_BANCO_DE_PRODUCAO=1 exige a variável DATABASE_URL_PRODUCAO.")

# conn_health_checks evita reaproveitar uma conexão que o Neon fechou
# ao desligar o banco por inatividade.
DATABASES = {
    "default": dj_database_url.config(
        env="DATABASE_URL_PRODUCAO" if USAR_BANCO_DE_PRODUCAO else "DATABASE_URL",
        default=f"sqlite:///{BASE_DIR / 'db.sqlite3'}",
        conn_max_age=60,
        conn_health_checks=True,
    )
}

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# ---------------------------------------------------------------------------
# Autenticação e sessão
# ---------------------------------------------------------------------------
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# Sessão de 30 dias, renovada a cada acesso: o app já abre logado.
SESSION_COOKIE_AGE = 60 * 60 * 24 * 30
SESSION_SAVE_EVERY_REQUEST = True

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
    # Limites de tentativas de login (UC01) e de cadastros (UC13). O
    # contador fica no cache em memória, então na Vercel ele vale por
    # instância, não no total.
    "DEFAULT_THROTTLE_RATES": {
        "entrar": "10/min",
        "criar_conta": "5/hour",
        # Cada pedido para organizar gasta cota gratuita do Groq (UC03).
        "organizar": "20/hour",
    },
}

# ---------------------------------------------------------------------------
# Idioma, fuso horário e arquivos estáticos
# ---------------------------------------------------------------------------
LANGUAGE_CODE = "pt-br"
TIME_ZONE = "America/Sao_Paulo"
USE_I18N = True
USE_TZ = True

# Com STATIC_ROOT definido, a Vercel roda o collectstatic no build e
# serve os arquivos (usados pelo painel /admin) pela CDN.
STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

# ---------------------------------------------------------------------------
# Assistente (UC03). Veja nucleo/assistente.py.
# ---------------------------------------------------------------------------
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")
GROQ_MODELO = os.environ.get("GROQ_MODELO", "openai/gpt-oss-120b")
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
GEMINI_MODELO = os.environ.get("GEMINI_MODELO", "")
