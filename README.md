# Hotel Pets (Vue) + API Pet Shop (FastAPI)

Frontend Vue/Vite ligado ao backend FastAPI e ao MySQL. As telas de listagem e detalhes consultam a API Python; o `db.json`/JSON Server não é usado para essas consultas.

## Executar localmente

1. Configure e execute o MySQL e o backend conforme o README do repositório [api-petshop](https://github.com/mizaelestevam/api-petshop). O backend precisa estar acessível em `http://127.0.0.1:8000`.
2. Na raiz deste projeto, opcionalmente copie `.env.example` para `.env` e ajuste `VITE_API_URL` se a API estiver em outro endereço.
3. Instale e execute o frontend:

```bash
npm install
npm run dev
```

Abra o endereço Vite mostrado no terminal (normalmente `http://localhost:5173`). A API deve continuar rodando em outro terminal. Acesse `http://127.0.0.1:8000/docs` para testar os quatro GETs diretamente.

## Endpoints usados

- `GET /tutores` — listagem de tutores;
- `GET /pets` — listagem de pets;
- `GET /tutores/{id}` — detalhes do tutor;
- `GET /pets/{id}` — detalhes do pet.

O frontend desempacota a propriedade `dados` do formato de resposta didático da API. Para testar, o MySQL deve conter o banco e as tabelas criadas pelo `schema.sql` do backend, além de registros de tutores e pets.
