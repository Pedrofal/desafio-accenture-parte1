# Cypress + API (DemoQA BookStore)

Automação **end‑to‑end via API** com **Cypress** executando, em uma única rodada:
**criar usuário → gerar token → autorizar → listar livros → adicionar 2 livros → consultar usuário → limpar dados**.

> Funciona em **Windows, macOS e Linux**. Não precisa abrir navegador (usa `cy.request`).

---

## 1) Pré‑requisitos

- **Node.js 18+** (ou 20+)
- **npm 9+** (vem com o Node)
- Acesso à internet (para `https://demoqa.com`)

Verifique versões:

```bash
node -v
npm -v
```

---

## 2) Como baixar e abrir a pasta

Baixe o arquivo `.zip` ou `.tar.gz` e extraia:

```bash
# macOS / Linux
unzip cypress-demoqa-api.zip
# ou
tar -xzf cypress-demoqa-api.tar.gz

# Windows (PowerShell)
Expand-Archive -Path .\cypress-demoqa-api.zip -DestinationPath .
```

Entre na pasta:

```bash
cd cypress-demoqa-api
```

---

## 3) Instalar dependências

```bash
npm install
```

---

## 4) Executar

### GUI (interativo)

```bash
npx cypress open
```

Escolha **E2E Testing → Chrome** e rode:

```
cypress/e2e/api/bookstore_flow.cy.js
```

### Headless (uma única execução)

```bash
npm test
```

---

## 5) (Opcional) Senha

Para alterar a senha usada na criação do usuário (precisa ser forte):

```bash
# macOS / Linux
export CYPRESS_DEMOQA_PASSWORD='Aa!12345zZ'

# Windows (PowerShell)
$env:CYPRESS_DEMOQA_PASSWORD='Aa!12345zZ'
```

---

## 6) Estrutura

```
cypress-demoqa-api/
├─ package.json
├─ cypress.config.js
├─ README.md
└─ cypress/
   ├─ e2e/api/bookstore_flow.cy.js
   └─ support/{e2e.js, commands.js}
```

---

## 7) Fluxo e endpoints

1. **POST /Account/v1/User**
2. **POST /Account/v1/GenerateToken**
3. **POST /Account/v1/Authorized**
4. **GET /BookStore/v1/Books**
5. **POST /BookStore/v1/Books** (adiciona 2 ISBNs)
6. **GET /Account/v1/User/{userId}**
7. **DELETE /BookStore/v1/Books?UserId=...** e **DELETE /Account/v1/User/{userId}** (_cleanup_)

O passo 6 usa `cy.then(...)` para garantir que `userId` e `token` estejam prontos.
