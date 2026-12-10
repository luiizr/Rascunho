"""
Ponto de entrada WSGI.

A Vercel encontra a aplicação pela configuração WSGI_APPLICATION
(em settings.py) e procura a variável `application` neste arquivo.
"""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()
