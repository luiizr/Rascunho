from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from dominio.models import Habito, Ideia, Projeto, Sugestao, Tarefa

Usuario = get_user_model()


class RevisarSugestoesTests(APITestCase):
    def setUp(self):
        self.ana = Usuario.objects.create_user(username="ana@exemplo.com", password="x")
        self.client.force_authenticate(self.ana)

    def sugestao(self, usuario=None, **campos):
        ideia = Ideia.objects.create(
            usuario=usuario or self.ana,
            texto="Organizar a festa da Ana",
            situacao=Ideia.Situacao.EM_REVISAO,
        )
        base = {
            "resultado": "sugestao",
            "tipo": "tarefa",
            "proxima_acao": "Mandar mensagem para os convidados",
            "importancia": "alta",
            "urgencia": "urgente",
            "periodo": "hoje",
            "duracao_minutos": 15,
            "motivo": "A festa é sábado",
        }
        return Sugestao.objects.create(ideia=ideia, **{**base, **campos})

    def aceitar(self, sugestao, **edicoes):
        return self.client.post(f"/api/sugestoes/{sugestao.id}/aceitar/", edicoes, format="json")

    def test_lista_as_pendentes_com_o_texto_da_ideia(self):
        self.sugestao()
        self.sugestao(situacao=Sugestao.Situacao.ACEITA)
        bia = Usuario.objects.create_user(username="bia@exemplo.com", password="x")
        self.sugestao(usuario=bia)

        resposta = self.client.get("/api/sugestoes/")

        self.assertEqual(len(resposta.json()), 1)
        self.assertEqual(resposta.json()[0]["ideia"]["texto"], "Organizar a festa da Ana")

    def test_aceitar_tarefa_cria_a_tarefa_e_organiza_a_ideia(self):
        sugestao = self.sugestao()

        resposta = self.aceitar(sugestao)

        self.assertEqual(resposta.status_code, 201)
        tarefa = Tarefa.objects.get()
        self.assertEqual(tarefa.titulo, "Mandar mensagem para os convidados")
        self.assertEqual(tarefa.periodo, "hoje")
        self.assertEqual(tarefa.motivo, "A festa é sábado")
        sugestao.refresh_from_db()
        self.assertEqual(sugestao.situacao, Sugestao.Situacao.ACEITA)
        self.assertEqual(sugestao.ideia.situacao, Ideia.Situacao.ORGANIZADA)

    def test_aceitar_com_edicao_grava_a_versao_editada(self):
        sugestao = self.sugestao()

        self.aceitar(sugestao, proxima_acao="Criar o grupo da festa", periodo="esta_semana")

        tarefa = Tarefa.objects.get()
        self.assertEqual(tarefa.titulo, "Criar o grupo da festa")
        self.assertEqual(tarefa.periodo, "esta_semana")

    def test_aceitar_projeto_cria_o_projeto_com_as_etapas(self):
        sugestao = self.sugestao(tipo="projeto", subtarefas=["Comprar bolo", "Decorar a sala"])

        self.aceitar(sugestao)

        projeto = Projeto.objects.get()
        self.assertEqual(projeto.titulo, "Organizar a festa da Ana")
        titulos = list(projeto.tarefas.values_list("titulo", "periodo"))
        self.assertEqual(
            titulos,
            [
                ("Mandar mensagem para os convidados", "hoje"),
                ("Comprar bolo", "sem_data"),
                ("Decorar a sala", "sem_data"),
            ],
        )

    def test_aceitar_habito_cria_o_habito(self):
        self.aceitar(self.sugestao(tipo="habito", proxima_acao="Ler 10 páginas"))

        self.assertEqual(Habito.objects.get().titulo, "Ler 10 páginas")

    def test_aceitar_algum_dia_guarda_a_ideia_no_banco_de_ideias(self):
        sugestao = self.sugestao(tipo="algum_dia")

        self.aceitar(sugestao)

        sugestao.ideia.refresh_from_db()
        self.assertEqual(sugestao.ideia.situacao, Ideia.Situacao.ALGUM_DIA)
        self.assertFalse(Tarefa.objects.exists())

    def test_preciso_de_voce_pode_ser_organizado_a_mao(self):
        sugestao = self.sugestao(resultado="preciso_de_voce", pergunta="Qual festa?", tipo="", proxima_acao="")

        sem_tipo = self.aceitar(sugestao)
        com_tipo = self.aceitar(sugestao, tipo="tarefa", proxima_acao="Escolher a data da festa")

        self.assertEqual(sem_tipo.status_code, 400)
        self.assertIn("tipo", sem_tipo.json())
        self.assertEqual(com_tipo.status_code, 201)
        self.assertEqual(Tarefa.objects.get().titulo, "Escolher a data da festa")

    def test_recusar_devolve_a_ideia_para_a_captura(self):
        sugestao = self.sugestao()

        resposta = self.client.post(f"/api/sugestoes/{sugestao.id}/recusar/")

        self.assertEqual(resposta.status_code, 204)
        sugestao.ideia.refresh_from_db()
        self.assertEqual(sugestao.ideia.situacao, Ideia.Situacao.NAO_ORGANIZADA)
        self.assertFalse(Tarefa.objects.exists())

    def test_responder_guarda_a_resposta_e_devolve_a_ideia_para_o_assistente(self):
        sugestao = self.sugestao(resultado="preciso_de_voce", pergunta="Qual festa?", tipo="")

        resposta = self.client.post(
            f"/api/sugestoes/{sugestao.id}/responder/",
            {"resposta": "O aniversário de 30 anos"},
            format="json",
        )

        self.assertEqual(resposta.status_code, 204)
        sugestao.ideia.refresh_from_db()
        self.assertEqual(sugestao.ideia.resposta, "O aniversário de 30 anos")
        self.assertEqual(sugestao.ideia.situacao, Ideia.Situacao.NAO_ORGANIZADA)

    def test_nao_responde_sugestao_sem_pergunta(self):
        sugestao = self.sugestao()

        resposta = self.client.post(f"/api/sugestoes/{sugestao.id}/responder/", {"resposta": "x"}, format="json")

        self.assertEqual(resposta.status_code, 400)

    def test_nao_mexe_em_sugestao_ja_revisada_nem_de_outra_pessoa(self):
        bia = Usuario.objects.create_user(username="bia@exemplo.com", password="x")
        aceita = self.sugestao(situacao=Sugestao.Situacao.ACEITA)
        da_bia = self.sugestao(usuario=bia)

        self.assertEqual(self.aceitar(aceita).status_code, 404)
        self.assertEqual(self.aceitar(da_bia).status_code, 404)
        self.assertFalse(Tarefa.objects.exists())

    def test_exige_login(self):
        self.client.force_authenticate(None)

        self.assertEqual(self.client.get("/api/sugestoes/").status_code, 403)
