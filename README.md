# Rascunho

Rascunho é um projeto em Python com React que auxilia nas suas tarefas diárias, é um site rápido focado na utilização mobile em que te permite jogar várias idéias e ter um auxílio na hora de organizá-las

> Projeto em desenvolvimento. Esta versão contém a estrutura inicial: a API e o front-end já conversam entre si, e as telas do app entram nas próximas etapas.

## Como funciona

1. **Capture.** A idéia principal é a de ser um sistema rápido, onde você abre ele e já cai numa caixa de texto. Escreve a ideia e envia, sem precisar organizar nada naquela hora.
2. **Organize depois.** Um assistente sugere como classificar cada ideia: tarefa, projeto, hábito, dividir em sub-tarefas ou "algum dia", com prioridade e período.
3. **Você decide.** O assistente só sugere. Quando não tem certeza, ele pergunta em vez de chutar, e nada é salvo sem a sua confirmação.

A pesquisa por trás dessas decisões, com estudos e referências, está em [docs/escopo.md](docs/escopo.md).

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Front-end | React, TypeScript, Vite, Tailwind CSS, Konsta UI (Material Design 3) |
| API | Python, Django, Django REST Framework |
| Banco de dados | PostgreSQL (Neon) |
| Hospedagem | Vercel (Subindo tanto o front quanto o back) |

## Estrutura

```
Rascunho/
├── backend/            API em Django
│   ├── config/         configurações, rotas principais e ponto de entrada WSGI
│   ├── casos_de_uso/   uma pasta por caso de uso (rotas, views e testes)
│   └── nucleo/         rota de saúde e middlewares usados por toda a API
├── frontend/           app em React + Vite
│   ├── src/api/        cliente HTTP que conversa com a API
│   └── vercel.json     repassa /api/* para a API em produção
└── docs/               escopo, design, pesquisa e casos de uso do projeto
```

O front-end chama sempre caminhos relativos, como `/api/saude/`. Em desenvolvimento, o Vite repassa essas chamadas para o Django local; em produção, a Vercel faz o mesmo para o projeto da API. Assim o navegador enxerga um único site, e o login por sessão do Django funciona sem configurar CORS.

Isso é necessário pois estamos hospedando na vercel, mas ainda serão feitas variáveis que nos ajude a subir em uma hospedagem diferente mais facilmente.

## Rodando localmente

Pré-requisitos: Python 3.12 ou mais recente e Node.js 20 ou mais recente.

### API

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    |    Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

O `.env` aponta para um PostgreSQL instalado no computador. Para criar o usuário e o banco (os comandos pedem a senha do usuário `postgres`):

```bash
createuser -U postgres --createdb --pwprompt rascunho
createdb -U postgres -O rascunho rascunho
```

Depois, troque `senha-local` no `.env` pela senha escolhida. A permissão `--createdb` é necessária porque o Django cria um banco separado para os testes.

A API sobe em `http://127.0.0.1:8000`. Teste com `http://127.0.0.1:8000/api/saude/`.

### Front-end

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

O app abre em `http://localhost:5173` e mostra se conseguiu falar com a API.

### Testes

```bash
cd backend
python manage.py test
```

## Variáveis de ambiente

Todas estão descritas em [backend/.env.example](backend/.env.example).

## Deploy na Vercel

São dois projetos ligados a este mesmo repositório:

| Projeto | Root Directory | Observação |
|---|---|---|
| API | `backend` | Cadastre as variáveis do `.env.example` no painel, com a URL "pooled" do Neon em `DATABASE_URL` |
| Front-end | `frontend` | Ajuste o endereço da API em `frontend/vercel.json` |

A Vercel não roda as migrations. Para aplicar no Neon a partir do computador, com `DATABASE_URL_PRODUCAO` preenchida no `.env`:

```bash
cd backend
USAR_BANCO_DE_PRODUCAO=1 python manage.py migrate
# PowerShell: $env:USAR_BANCO_DE_PRODUCAO="1"; python manage.py migrate
```

## Licença

A definir.

(Esse projeto ainda está em desenvolvimento, é importante salientar que todo e qualquer arquivo desse sistema pode ser modificado, inclusive esse readme!)