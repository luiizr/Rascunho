from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from dominio.models import Ideia

Usuario = get_user_model()


class CapturarIdeiaTests(APITestCase):
    def setUp(self):
        self.ana = Usuario.objects.create_user(username="ana@exemplo.com", password="x")
        self.bia = Usuario.objects.create_user(username="bia@exemplo.com", password="x")
        self.client.force_authenticate(self.ana)

    def test_exige_login(self):
        self.client.force_authenticate(None)

        self.assertEqual(self.client.get("/api/ideias/").status_code, 403)
        self.assertEqual(self.client.post("/api/ideias/", {"texto": "x"}).status_code, 403)

    def test_guarda_a_ideia_como_nao_organizada(self):
        resposta = self.client.post("/api/ideias/", {"texto": "  Ligar pro dentista  "}, format="json")

        self.assertEqual(resposta.status_code, 201)
        self.assertEqual(resposta.json()["texto"], "Ligar pro dentista")
        self.assertEqual(resposta.json()["situacao"], "nao_organizada")
        self.assertEqual(Ideia.objects.get().usuario, self.ana)

    def test_recusa_texto_vazio(self):
        resposta = self.client.post("/api/ideias/", {"texto": "   "}, format="json")

        self.assertEqual(resposta.status_code, 400)
        self.assertFalse(Ideia.objects.exists())

    def test_lista_mostra_a_resposta_dada_ao_assistente(self):
        Ideia.objects.create(usuario=self.ana, texto="resolver aquilo", resposta="pagar o boleto do cartão")
        Ideia.objects.create(usuario=self.ana, texto="ligar pro dentista")

        ideias = {ideia["texto"]: ideia for ideia in self.client.get("/api/ideias/").json()}

        self.assertEqual(ideias["resolver aquilo"]["resposta"], "pagar o boleto do cartão")
        self.assertEqual(ideias["ligar pro dentista"]["resposta"], "")

    def test_nao_aceita_resposta_ao_criar(self):
        self.client.post("/api/ideias/", {"texto": "x", "resposta": "inventada"}, format="json")

        self.assertEqual(Ideia.objects.get().resposta, "")

    def test_lista_so_as_ideias_do_proprio_usuario_mais_novas_primeiro(self):
        Ideia.objects.create(usuario=self.ana, texto="primeira")
        Ideia.objects.create(usuario=self.ana, texto="segunda")
        Ideia.objects.create(usuario=self.bia, texto="da Bia")
        Ideia.objects.create(usuario=self.ana, texto="já organizada", situacao=Ideia.Situacao.ORGANIZADA)

        resposta = self.client.get("/api/ideias/")

        self.assertEqual([ideia["texto"] for ideia in resposta.json()], ["segunda", "primeira"])

    def test_apaga_a_propria_ideia(self):
        ideia = Ideia.objects.create(usuario=self.ana, texto="digitei errado")

        resposta = self.client.delete(f"/api/ideias/{ideia.id}/")

        self.assertEqual(resposta.status_code, 204)
        self.assertFalse(Ideia.objects.exists())

    def test_nao_apaga_ideia_de_outra_pessoa(self):
        ideia = Ideia.objects.create(usuario=self.bia, texto="da Bia")

        resposta = self.client.delete(f"/api/ideias/{ideia.id}/")

        self.assertEqual(resposta.status_code, 404)
        self.assertTrue(Ideia.objects.exists())
