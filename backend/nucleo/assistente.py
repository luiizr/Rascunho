"""
Conversa com o assistente que sugere como organizar as ideias (UC03).

O Groq é o serviço principal e o Gemini, a reserva (seção 15.2 do escopo).
Os dois respondem num formato fixo, descrito em ESQUEMA_DA_RESPOSTA, e
este módulo só devolve o JSON já lido. Quem confere cada campo e decide o
que guardar é o caso de uso (casos_de_uso/organizar_ideias/).
"""
import json
import logging

from django.conf import settings

logger = logging.getLogger(__name__)

# Tempo máximo de espera por serviço, em segundos. Se o Groq demorar
# demais, ainda sobra tempo para tentar o Gemini no mesmo pedido.
TEMPO_LIMITE = 20

# Instruções curtas de propósito: modelos aproveitam pior informações no
# meio de textos longos e se distraem com o que é irrelevante (referências
# R3 e R4 do escopo). Cada regra vem da seção 3 do escopo:
# - próxima ação concreta, com verbo: referências 5 e 6;
# - dividir ideias grandes em etapas: referências 7 e 8;
# - importância e urgência separadas, com o motivo: referência 9;
# - "preciso de você" em vez de adivinhar: seção 15.1.
INSTRUCOES = """\
Você ajuda uma pessoa a organizar ideias anotadas às pressas, em português do Brasil.
Para cada ideia recebida, devolva um item com o mesmo "id".

Regras:
- Se a ideia for vaga demais para organizar sem adivinhar, use resultado "preciso_de_voce" e escreva uma pergunta curta em "pergunta". Deixe os outros campos nulos e "subtarefas" vazia.
- A ideia é vaga quando não diz o que fazer de concreto. Exemplos: "terminar o sistema" sem dizer o que falta, "resolver aquilo", "ver a questão do banco". Nesses casos, pergunte o que falta ou qual é o primeiro passo. Na dúvida, pergunte.
- Use só o que está escrito na ideia e na resposta. Nunca invente etapas, nomes, datas ou detalhes genéricos para preencher lacunas.
- Caso contrário, use resultado "sugestao" e "pergunta" nula.
- tipo: "tarefa" (uma ação só), "projeto" (precisa de várias etapas), "habito" (algo para repetir) ou "algum_dia" (vontade sem compromisso agora).
- proxima_acao: a primeira ação concreta, começando com verbo. Se possível, diga quando ou onde.
- subtarefas: só para "projeto", de 2 a 6 etapas começando com verbo, sem repetir a próxima ação. Cada etapa precisa sair do que a pessoa escreveu; se não der para saber as etapas, pergunte em vez de sugerir. Para os outros tipos, lista vazia.
- importancia ("alta", "media", "baixa") e urgencia ("urgente", "nao_urgente") são avaliadas separadamente. Algo urgente não é automaticamente importante.
- motivo: uma frase curta dizendo por que isso importa para a pessoa. Não invente fatos que não estão na ideia.
- periodo: "hoje", "esta_semana", "proxima_semana" ou "sem_data".
- duracao_minutos: estimativa para a próxima ação, ou nulo se não der para estimar.
- Se a ideia vier com "resposta", é a resposta da pessoa a uma pergunta sua. Use essa informação.
"""

_TEXTO_OU_NULO = {"type": ["string", "null"]}


def _opcoes_ou_nulo(*opcoes):
    return {"type": ["string", "null"], "enum": [*opcoes, None]}


# No modo estrito do Groq, todos os campos precisam estar em "required" e
# os objetos precisam de "additionalProperties": false. Campos opcionais
# aceitam null (referência R7 do escopo).
ESQUEMA_DA_RESPOSTA = {
    "type": "object",
    "properties": {
        "ideias": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "integer"},
                    "resultado": {"type": "string", "enum": ["sugestao", "preciso_de_voce"]},
                    "pergunta": _TEXTO_OU_NULO,
                    "tipo": _opcoes_ou_nulo("tarefa", "projeto", "habito", "algum_dia"),
                    "proxima_acao": _TEXTO_OU_NULO,
                    "subtarefas": {"type": "array", "items": {"type": "string"}},
                    "importancia": _opcoes_ou_nulo("alta", "media", "baixa"),
                    "urgencia": _opcoes_ou_nulo("urgente", "nao_urgente"),
                    "motivo": _TEXTO_OU_NULO,
                    "periodo": _opcoes_ou_nulo("hoje", "esta_semana", "proxima_semana", "sem_data"),
                    "duracao_minutos": {"type": ["integer", "null"]},
                },
                "required": [
                    "id",
                    "resultado",
                    "pergunta",
                    "tipo",
                    "proxima_acao",
                    "subtarefas",
                    "importancia",
                    "urgencia",
                    "motivo",
                    "periodo",
                    "duracao_minutos",
                ],
                "additionalProperties": False,
            },
        }
    },
    "required": ["ideias"],
    "additionalProperties": False,
}


class AssistenteIndisponivel(Exception):
    """Nenhum serviço respondeu (UC03, extensão 3b)."""


def _pedir_ao_groq(mensagem: str) -> str:
    from groq import Groq

    cliente = Groq(api_key=settings.GROQ_API_KEY, timeout=TEMPO_LIMITE, max_retries=0)
    resposta = cliente.chat.completions.create(
        model=settings.GROQ_MODELO,
        messages=[
            {"role": "system", "content": INSTRUCOES},
            {"role": "user", "content": mensagem},
        ],
        response_format={
            "type": "json_schema",
            "json_schema": {
                "name": "organizacao",
                "strict": True,
                "schema": ESQUEMA_DA_RESPOSTA,
            },
        },
    )
    return resposta.choices[0].message.content


def _pedir_ao_gemini(mensagem: str) -> str:
    from google import genai
    from google.genai import types

    cliente = genai.Client(
        api_key=settings.GEMINI_API_KEY,
        http_options=types.HttpOptions(timeout=TEMPO_LIMITE * 1000),
    )
    resposta = cliente.models.generate_content(
        model=settings.GEMINI_MODELO,
        contents=mensagem,
        config=types.GenerateContentConfig(
            system_instruction=INSTRUCOES,
            response_mime_type="application/json",
            response_json_schema=ESQUEMA_DA_RESPOSTA,
        ),
    )
    return resposta.text


def _servicos_configurados():
    """Serviços na ordem de tentativa, só os que têm chave configurada."""
    servicos = []
    if settings.GROQ_API_KEY:
        servicos.append(("groq", _pedir_ao_groq))
    if settings.GEMINI_API_KEY and settings.GEMINI_MODELO:
        servicos.append(("gemini", _pedir_ao_gemini))
    return servicos


def pedir_organizacao(ideias: list[dict]) -> tuple[str, list[dict]]:
    """
    Envia as ideias e devolve (serviço que respondeu, itens da resposta).

    Cada ideia é um dicionário com "id", "texto" e, quando houver,
    "resposta". Tenta o Groq e, se ele falhar por qualquer motivo (fora do
    ar, sem cota, resposta que não é JSON), tenta o Gemini.
    """
    mensagem = json.dumps({"ideias": ideias}, ensure_ascii=False)

    for nome, pedir in _servicos_configurados():
        try:
            conteudo = json.loads(pedir(mensagem))
            return nome, list(conteudo["ideias"])
        except Exception:
            # O erro fica registrado no log, mas não para o app: segue
            # para o próximo serviço.
            logger.exception("O serviço %s não respondeu à organização.", nome)

    raise AssistenteIndisponivel
