import json
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import SimpleTestCase, override_settings
from rest_framework.test import APITestCase

from dominio.models import Ideia, Sugestao
from nucleo import assistente

Usuario = get_user_model()

PEDIR = "casos_de_uso.organizar_ideias.views.pedir_organizacao"


def item(ideia_id, **campos):
    """Um item de resposta do assistente, como o formato fixo exige."""
    base = {
        "id": ideia_id,
        "resultado": "sugestao",
        "pergunta": None,
        "tipo": "tarefa",
        "proxima_acao": "Ligar para o dentista amanhã cedo",
        "subtarefas": [],
        "importancia": "alta",
        "urgencia": "nao_urgente",
        "motivo": "Cuidar da saúde",
        "periodo": "esta_semana",
        "duracao_minutos": 10,
    }
    return {**base, **campos}


class OrganizarIdeiasTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.ana = Usuario.objects.create_user(username="ana@exemplo.com", password="x")
        self.client.force_authenticate(self.ana)

    def ideia(self, texto="Ligar pro dentista", usuario=None, **campos):
        return Ideia.objects.create(usuario=usuario or self.ana, texto=texto, **campos)

    def test_guarda_a_sugestao_e_tira_a_ideia_da_captura(self):
        ideia = self.ideia()

        with patch(PEDIR, return_value=("groq", [item(ideia.id)])) as pedir:
            resposta = self.client.post("/api/organizacoes/")

        self.assertEqual(resposta.status_code, 201)
        self.assertEqual(resposta.json(), {"sugestoes": 1, "perguntas": 0, "restantes": 0})
        pedir.assert_called_once_with([{"id": ideia.id, "texto": "Ligar pro dentista"}])
        sugestao = Sugestao.objects.get()
        self.assertEqual(sugestao.tipo, "tarefa")
        self.assertEqual(sugestao.servico, "groq")
        ideia.refresh_from_db()
        self.assertEqual(ideia.situacao, Ideia.Situacao.EM_REVISAO)

    def test_guarda_a_pergunta_quando_o_assistente_precisa_de_voce(self):
        ideia = self.ideia("coisa da Ana")
        pergunta = item(
            ideia.id,
            resultado="preciso_de_voce",
            pergunta="Que coisa da Ana?",
            tipo=None,
            proxima_acao=None,
        )

        with patch(PEDIR, return_value=("groq", [pergunta])):
            resposta = self.client.post("/api/organizacoes/")

        self.assertEqual(resposta.json()["perguntas"], 1)
        self.assertEqual(Sugestao.objects.get().pergunta, "Que coisa da Ana?")

    def test_resposta_fora_do_formato_vira_pergunta_sem_inventar_nada(self):
        boa = self.ideia("boa")
        ruim = self.ideia("ruim")
        sumida = self.ideia("sumida")
        itens = [item(boa.id), item(ruim.id, tipo="inventado"), item(999)]

        with patch(PEDIR, return_value=("groq", itens)):
            self.client.post("/api/organizacoes/")

        self.assertEqual(Sugestao.objects.get(ideia=boa).resultado, "sugestao")
        for ideia in (ruim, sumida):
            sugestao = Sugestao.objects.get(ideia=ideia)
            self.assertEqual(sugestao.resultado, "preciso_de_voce")
            self.assertEqual(sugestao.tipo, "")
        self.assertEqual(Sugestao.objects.count(), 3)

    def test_envia_a_resposta_do_usuario_junto_com_a_ideia(self):
        ideia = self.ideia("coisa da Ana", resposta="O presente de aniversário")

        with patch(PEDIR, return_value=("groq", [item(ideia.id)])) as pedir:
            self.client.post("/api/organizacoes/")

        self.assertEqual(pedir.call_args.args[0][0]["resposta"], "O presente de aniversário")

    def test_assistente_indisponivel_deixa_as_ideias_como_estavam(self):
        ideia = self.ideia()

        with patch(PEDIR, side_effect=assistente.AssistenteIndisponivel):
            resposta = self.client.post("/api/organizacoes/")

        self.assertEqual(resposta.status_code, 503)
        ideia.refresh_from_db()
        self.assertEqual(ideia.situacao, Ideia.Situacao.NAO_ORGANIZADA)
        self.assertFalse(Sugestao.objects.exists())

    def test_envia_so_as_ideias_pendentes_do_proprio_usuario(self):
        bia = Usuario.objects.create_user(username="bia@exemplo.com", password="x")
        minha = self.ideia("minha")
        self.ideia("da Bia", usuario=bia)
        self.ideia("já organizada", situacao=Ideia.Situacao.ORGANIZADA)

        with patch(PEDIR, return_value=("groq", [item(minha.id)])) as pedir:
            self.client.post("/api/organizacoes/")

        self.assertEqual([i["texto"] for i in pedir.call_args.args[0]], ["minha"])

    def test_sem_ideias_pendentes_nao_chama_o_assistente(self):
        with patch(PEDIR) as pedir:
            resposta = self.client.post("/api/organizacoes/")

        self.assertEqual(resposta.status_code, 400)
        pedir.assert_not_called()

    def test_exige_login(self):
        self.client.force_authenticate(None)

        self.assertEqual(self.client.post("/api/organizacoes/").status_code, 403)


@override_settings(GROQ_API_KEY="chave-groq", GEMINI_API_KEY="chave-gemini", GEMINI_MODELO="modelo")
class AssistenteTests(SimpleTestCase):
    resposta = json.dumps({"ideias": [item(1)]})

    def test_usa_o_groq_quando_ele_responde(self):
        with patch.object(assistente, "_pedir_ao_groq", return_value=self.resposta), patch.object(
            assistente, "_pedir_ao_gemini"
        ) as gemini:
            servico, itens = assistente.pedir_organizacao([{"id": 1, "texto": "x"}])

        self.assertEqual(servico, "groq")
        self.assertEqual(itens[0]["id"], 1)
        gemini.assert_not_called()

    def test_usa_o_gemini_quando_o_groq_falha(self):
        with patch.object(assistente, "_pedir_ao_groq", side_effect=RuntimeError("sem cota")), patch.object(
            assistente, "_pedir_ao_gemini", return_value=self.resposta
        ), self.assertLogs("nucleo.assistente", "ERROR"):
            servico, _ = assistente.pedir_organizacao([{"id": 1, "texto": "x"}])

        self.assertEqual(servico, "gemini")

    def test_avisa_quando_os_dois_falham(self):
        with patch.object(assistente, "_pedir_ao_groq", return_value="não é JSON"), patch.object(
            assistente, "_pedir_ao_gemini", side_effect=RuntimeError
        ), self.assertLogs("nucleo.assistente", "ERROR"):
            with self.assertRaises(assistente.AssistenteIndisponivel):
                assistente.pedir_organizacao([{"id": 1, "texto": "x"}])

    @override_settings(GROQ_API_KEY="", GEMINI_API_KEY="")
    def test_sem_chaves_o_assistente_fica_indisponivel(self):
        with self.assertRaises(assistente.AssistenteIndisponivel):
            assistente.pedir_organizacao([{"id": 1, "texto": "x"}])
