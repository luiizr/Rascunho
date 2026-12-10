from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import Client, TestCase

Usuario = get_user_model()


class CriarContaTests(TestCase):
    def setUp(self):
        cache.clear()  # zera o limite de cadastros entre um teste e outro
        self.navegador = Client(enforce_csrf_checks=True)
        self.navegador.get("/api/sessao/csrf/")

    def criar(self, nome="Bia", email="bia@exemplo.com", senha="lapis-azul-da-tarde", token=None):
        return self.navegador.post(
            "/api/contas/",
            {"nome": nome, "email": email, "senha": senha},
            content_type="application/json",
            # O Django troca o token a cada login, então lê sempre o atual.
            headers={"X-CSRFToken": token or self.navegador.cookies["csrftoken"].value},
        )

    def test_cria_a_conta_e_ja_abre_a_sessao(self):
        resposta = self.criar()

        self.assertEqual(resposta.status_code, 201)
        self.assertEqual(
            resposta.json(),
            {"autenticado": True, "usuario": {"nome": "Bia", "email": "bia@exemplo.com"}},
        )
        self.assertTrue(self.navegador.get("/api/sessao/").json()["autenticado"])

    def test_guarda_o_email_em_minusculas_e_nao_guarda_a_senha_pura(self):
        self.criar(email="Bia@Exemplo.com")

        usuario = Usuario.objects.get()
        self.assertEqual(usuario.username, "bia@exemplo.com")
        self.assertNotEqual(usuario.password, "lapis-azul-da-tarde")
        self.assertTrue(usuario.check_password("lapis-azul-da-tarde"))

    def test_recusa_email_ja_cadastrado(self):
        Usuario.objects.create_user(username="bia@exemplo.com", email="bia@exemplo.com", password="x")

        resposta = self.criar(email="BIA@exemplo.com")

        self.assertEqual(resposta.status_code, 400)
        self.assertIn("email", resposta.json())

    def test_recusa_senha_fraca_e_explica_o_motivo(self):
        resposta = self.criar(senha="12345678")

        self.assertEqual(resposta.status_code, 400)
        self.assertIn("senha", resposta.json())
        self.assertFalse(Usuario.objects.exists())

    def test_recusa_pedido_sem_token_csrf(self):
        resposta = self.criar(token="token-invalido")

        self.assertEqual(resposta.status_code, 403)

    def test_limita_cadastros_seguidos(self):
        for numero in range(5):
            self.criar(email=f"pessoa{numero}@exemplo.com")
            self.navegador.logout()
            self.navegador.get("/api/sessao/csrf/")

        resposta = self.criar(email="mais-uma@exemplo.com")

        self.assertEqual(resposta.status_code, 429)
