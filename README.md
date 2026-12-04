# API Pet Shop + Hotel Pets

Backend simples em FastAPI e MySQL. Siga os passos nesta ordem.

## 1. Preparar o MySQL

No MySQL Workbench, execute o arquivo `schema.sql`. Ele cria o banco `petshop_api` e as tabelas `tutores` e `pets`; cada pet referencia seu tutor por `tutor_id`.

## 2. Configurar a conexão

Crie um arquivo `.env` na pasta da API (não publique esse arquivo) com os dados do seu MySQL:

```dotenv
DB_HOST=localhost
DB_PORT=3306
DB_NAME=petshop_api
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
```

## 3. Instalar e iniciar a API (PowerShell no VS Code)

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

Mantenha esse terminal aberto e acesse `http://127.0.0.1:8000/docs`. Teste `GET /tutores`, `GET /pets` e as duas consultas por ID. Para cadastrar, use POST no Swagger.

## 4. Iniciar o frontend

Em outro terminal, no repositório `hotel-pets-2info2`:

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite. Por padrão, o frontend chama a API local em `http://127.0.0.1:8000`. Se a API estiver em outro endereço, crie `.env` no frontend com `VITE_API_URL=http://endereco-da-api:8000` e reinicie o Vite.

## Endpoints da atividade

- `GET /tutores` — listar tutores;
- `GET /pets` — listar pets;
- `GET /tutores/{tutor_id}` — consultar tutor por ID;
- `GET /pets/{pet_id}` — consultar pet por ID.

A API também oferece `POST /tutores` e `POST /pets` para os formulários do frontend. As respostas seguem o padrão estudado em aula: dados em JSON com status HTTP; os GETs retornam `dados` e `didatica` com o SQL e seus parâmetros.
