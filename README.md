# Desafio Técnico Java/Node.js - API Projetos

Este projeto é uma API RESTful para gerenciamento de projetos, construída com **Node.js**, **TypeORM**, **PostgreSQL** e Docker.  
Inclui endpoints de listagem, busca e filtragem de projetos, além de documentação Swagger.

---

## 🛠 Pré-requisitos

- Git
- Docker & Docker Compose
- Node.js 18+ e npm (para rodar localmente)
- Insomnia / Postman (para testar endpoints)
- (Opcional) psql / DBeaver para acessar o banco

---

## 1️⃣ Clonar o repositório

```bash
cd desafio-tecnico-java-pleno/back/desafio-tecnico-java-pleno
````

## 2️⃣ Variáveis de ambiente

O projeto usa valores fixos no `docker-compose.yml`. Se quiser usar `.env`:

```env
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin
POSTGRES_DB=projetos
API_PORT=8080
DB_PORT=5432
```

Ajuste os arquivos `docker-compose.yml` e `src/database/database.ts` se necessário.

---

## 3️⃣ Rodar com Docker Compose (recomendado)

Parar containers antigos (opcional):

```bash
docker-compose down -v
```

Subir containers com build:

```bash
docker-compose up --build
```

Checar containers ativos:

```bash
docker ps
```

Ver logs da API:

```bash
docker-compose logs -f api
# ou
docker logs -f projeto-api
```

Parar containers:

```bash
docker-compose down
```

---

## 4️⃣ Acessar a API

* **URL base:** `http://localhost:8080`
* **Endpoint root (teste):** `GET http://localhost:8080/` → retorna `API rodando 🚀`
* **Swagger docs:** `http://localhost:8080/api-docs`

No **Insomnia** ou **Postman**:

1. Criar requisição GET
2. URL: `http://localhost:8080/projetos` (ou outro endpoint)
3. Enviar e conferir resposta JSON

---

## 5️⃣ Importar CSV para o Postgres

Se quiser popular o banco com `projetos.csv`:

### Opção A — CSV montado como volume (`docker-compose.yml`)

```bash
docker exec -it projeto-db bash
psql -U admin -d projetos
\COPY projeto(id, nome, descricao, responsavel, secretaria, municipio, eixo, "acaoEstrategica", categoria, tipo, ativo, ano, "valorGlobal", "valorFinanceiro", "prazoInicial", "prazoFinal", "dataCriacao", "ultimaAtualizacao", prioridade, status) FROM '/projetos.csv' DELIMITER ';' CSV HEADER;
```

### Opção B — copiar CSV e importar

```bash
docker cp ./projetos.csv projeto-db:/tmp/projetos.csv
docker exec -it projeto-db bash
psql -U admin -d projetos -c "\COPY projeto(...) FROM '/tmp/projetos.csv' DELIMITER ';' CSV HEADER;"
```

---

## 6️⃣ Rodar localmente sem Docker (dev)

Instalar dependências:

```bash
npm install
```

Ajustar `src/database/database.ts` para `host: "localhost"` e suas credenciais.

Compilar e rodar:

```bash
npm run build
npm run serve
# ou em dev com ts-node-dev / nodemon
npm run dev
```

---

## 7️⃣ Rodar testes (unit / integration)

Jest + ts-jest:

```bash
npm test
# ou
npx jest --watch
```

⚠️ Dica: use `import "reflect-metadata";` no topo dos testes e configure `setupFiles` no `jest.config.js`.

---

## 8️⃣ Troubleshooting rápido

### Banco não conecta (`ECONNREFUSED 127.0.0.1:5432`)

* Use `host: "postgres"` na `DataSource` se estiver no Docker
* Assegure `depends_on: - postgres` no serviço API

### Erro TypeORM/Decorators em Jest

* Garanta `experimentalDecorators` e `emitDecoratorMetadata` no `tsconfig.json`
* Carregue `reflect-metadata` antes de importar entidades
* Mock decorators se necessário para testes isolados

### Build Docker falhando por testes

* Exclua `src/test` do `tsconfig.json` (`exclude`) ou tipar mocks corretamente

---

## 9️⃣ Comandos úteis resumidos

```bash
# Docker
docker-compose up --build
docker-compose down -v
docker ps
docker logs -f projeto-api

# Local
npm install
npm run build
npm run serve
npm run dev

# Tests
npm test
npx jest --watch
```