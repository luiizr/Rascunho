from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import Client, TestCase


class CsrfTests(TestCase):
    def test_define_cookie_csrf(self):
        resposta = self.client.get("/api/sessao/csrf/")

        self.assertEqual(resposta.status_code, 200)
        self.assertIn("csrftoken", resposta.cookies)


class SessaoTests(TestCase):
    def setUp(self):
        cache.clear()  # zera o limite de tentativas entre um teste e outro
        get_user_model().objects.create_user(
            username="ana@exemplo.com",
            email="ana@exemplo.com",
            first_name="Ana",
            password="senha-de-teste-123",
        )
        # Este cliente confere o CSRF, como o navegador de verdade.
        self.navegador = Client(enforce_csrf_checks=True)
        self.navegador.get("/api/sessao/csrf/")
        self.token = self.navegador.cookies["csrftoken"].value

    def entrar(self, email="ana@exemplo.com", senha="senha-de-teste-123", token=None):
        return self.navegador.post(
            "/api/sessao/",
            {"email": email, "senha": senha},
            content_type="application/json",
            headers={"X-CSRFToken": token or self.token},
        )

    def test_sem_sessao_responde_nao_autenticado(self):
        resposta = self.navegador.get("/api/sessao/")

        self.assertEqual(resposta.json(), {"autenticado": False})

    def test_entra_com_dados_corretos(self):
        resposta = self.entrar()

        self.assertEqual(resposta.status_code, 200)
        self.assertEqual(
            resposta.json(),
            {"autenticado": True, "usuario": {"nome": "Ana", "email": "ana@exemplo.com"}},
        )
        self.assertEqual(self.navegador.get("/api/sessao/").json()["autenticado"], True)

    def test_aceita_email_com_letras_maiusculas(self):
        resposta = self.entrar(email="Ana@Exemplo.com")

        self.assertEqual(resposta.status_code, 200)

    def test_recusa_senha_errada_sem_dizer_qual_campo_errou(self):
        resposta = self.entrar(senha="errada")

        self.assertEqual(resposta.status_code, 400)
        self.assertEqual(resposta.json(), {"detalhe": "E-mail ou senha incorretos."})

    def test_recusa_pedido_sem_token_csrf(self):
        resposta = self.entrar(token="token-invalido")

        self.assertEqual(resposta.status_code, 403)

    def test_sair_encerra_a_sessao(self):
        self.entrar()
        token_novo = self.navegador.cookies["csrftoken"].value  # o Django troca o token ao entrar

        resposta = self.navegador.delete("/api/sessao/", headers={"X-CSRFToken": token_novo})

        self.assertEqual(resposta.status_code, 204)
        self.assertEqual(self.navegador.get("/api/sessao/").json(), {"autenticado": False})

    def test_limita_tentativas_seguidas(self):
        for _ in range(10):
            self.entrar(senha="errada")

        resposta = self.entrar()

        self.assertEqual(resposta.status_code, 429)
