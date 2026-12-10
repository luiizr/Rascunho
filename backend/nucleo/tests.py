from django.test import TestCase


class SaudeTests(TestCase):
    def test_responde_ok_sem_login(self):
        resposta = self.client.get("/api/saude/")

        self.assertEqual(resposta.status_code, 200)
        self.assertEqual(resposta.json(), {"status": "ok"})

    def test_resposta_da_api_nao_vai_para_cache(self):
        resposta = self.client.get("/api/saude/")

        self.assertEqual(resposta["Cache-Control"], "private, no-store")

