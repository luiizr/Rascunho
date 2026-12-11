from datetime import timedelta

from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase

from dominio.models import Habito, Projeto, Tarefa

Usuario = get_user_model()


class TarefasDoDiaTests(APITestCase):
    def setUp(self):
        self.ana = Usuario.objects.create_user(username="ana@exemplo.com", password="x")
        self.bia = Usuario.objects.create_user(username="bia@exemplo.com", password="x")
        self.client.force_authenticate(self.ana)

    def tarefa(self, titulo, **campos):
        return Tarefa.objects.create(usuario=campos.pop("usuario", self.ana), titulo=titulo, **campos)

    def titulos(self):
        return [tarefa["titulo"] for tarefa in self.client.get("/api/tarefas/").json()]

    def test_exige_login(self):
        self.client.force_authenticate(None)

        self.assertEqual(self.client.get("/api/tarefas/").status_code, 403)
        self.assertEqual(self.client.get("/api/habitos/").status_code, 403)

    def test_lista_so_as_tarefas_do_proprio_usuario(self):
        self.tarefa("minha")
        self.tarefa("da Bia", usuario=self.bia)

        self.assertEqual(self.titulos(), ["minha"])

    def test_ordena_por_importancia_e_depois_por_urgencia(self):
        self.tarefa("sem importância")
        self.tarefa("baixa", importancia="baixa")
        self.tarefa("alta e tranquila", importancia="alta", urgencia="nao_urgente")
        self.tarefa("alta e urgente", importancia="alta", urgencia="urgente")
        self.tarefa("média", importancia="media")

        self.assertEqual(
            self.titulos(),
            ["alta e urgente", "alta e tranquila", "média", "baixa", "sem importância"],
        )

    def test_mostra_concluidas_hoje_mas_esconde_as_de_dias_anteriores(self):
        self.tarefa("pendente")
        self.tarefa("feita hoje", concluida_em=timezone.now())
        self.tarefa("feita ontem", concluida_em=timezone.now() - timedelta(days=1))

        self.assertEqual(sorted(self.titulos()), ["feita hoje", "pendente"])

    def test_traz_o_nome_do_projeto(self):
        projeto = Projeto.objects.create(usuario=self.ana, titulo="Festa da Ana")
        self.tarefa("Encomendar o bolo", projeto=projeto)
        self.tarefa("Avulsa")

        projetos = {tarefa["titulo"]: tarefa["projeto"] for tarefa in self.client.get("/api/tarefas/").json()}

        self.assertEqual(projetos, {"Encomendar o bolo": "Festa da Ana", "Avulsa": None})

    def test_concluir_e_desfazer(self):
        tarefa = self.tarefa("Ligar pro dentista")

        concluida = self.client.post(f"/api/tarefas/{tarefa.id}/concluir/")
        self.assertTrue(concluida.json()["concluida"])
        tarefa.refresh_from_db()
        self.assertIsNotNone(tarefa.concluida_em)

        desfeita = self.client.post(f"/api/tarefas/{tarefa.id}/desfazer/")
        self.assertFalse(desfeita.json()["concluida"])
        tarefa.refresh_from_db()
        self.assertIsNone(tarefa.concluida_em)

    def test_concluir_de_novo_mantem_o_horario_original(self):
        momento = timezone.now() - timedelta(hours=2)
        tarefa = self.tarefa("x", concluida_em=momento)

        self.client.post(f"/api/tarefas/{tarefa.id}/concluir/")

        tarefa.refresh_from_db()
        self.assertEqual(tarefa.concluida_em, momento)

    def test_adiar_muda_so_o_periodo(self):
        tarefa = self.tarefa("x", periodo="hoje")

        resposta = self.client.patch(
            f"/api/tarefas/{tarefa.id}/",
            {"periodo": "proxima_semana", "titulo": "trocado"},
            format="json",
        )

        self.assertEqual(resposta.status_code, 200)
        tarefa.refresh_from_db()
        self.assertEqual(tarefa.periodo, "proxima_semana")
        self.assertEqual(tarefa.titulo, "x")

    def test_recusa_periodo_invalido(self):
        tarefa = self.tarefa("x")

        resposta = self.client.patch(f"/api/tarefas/{tarefa.id}/", {"periodo": "amanha"}, format="json")

        self.assertEqual(resposta.status_code, 400)

    def test_nao_mexe_na_tarefa_de_outra_pessoa(self):
        tarefa = self.tarefa("da Bia", usuario=self.bia)

        self.assertEqual(self.client.post(f"/api/tarefas/{tarefa.id}/concluir/").status_code, 404)
        self.assertEqual(
            self.client.patch(f"/api/tarefas/{tarefa.id}/", {"periodo": "hoje"}, format="json").status_code,
            404,
        )

    def test_lista_os_habitos_ativos(self):
        Habito.objects.create(usuario=self.ana, titulo="Ler 10 páginas")
        Habito.objects.create(usuario=self.ana, titulo="Arquivado", arquivado=True)
        Habito.objects.create(usuario=self.bia, titulo="Da Bia")

        titulos = [habito["titulo"] for habito in self.client.get("/api/habitos/").json()]

        self.assertEqual(titulos, ["Ler 10 páginas"])
