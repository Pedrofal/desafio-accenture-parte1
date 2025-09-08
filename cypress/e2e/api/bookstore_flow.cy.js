describe("BookStore API - Fluxo E2E", () => {
  const suffix = Date.now();
  const userName = `qa_${suffix}`;
  const password = Cypress.env("DEMOQA_PASSWORD") || "Aa!12345zZ";

  let userId;
  let token;
  let chosenIsbns = [];

  after(() => {
    if (userId && token) {
      cy.apiDeleteAllBooks(userId, token).then(() => {
        cy.apiDeleteUser(userId, token);
      });
    }
  });

  it("Executa o fluxo completo com sucesso", () => {
    // 1) Criar usuário
    cy.apiCreateUser(userName, password).then((res) => {
      expect([201, 200]).to.include(res.status);
      expect(res.body).to.have.property("userID");
      expect(res.body).to.have.property("username", userName);
      userId = res.body.userID;
    });

    // 2) Gerar token
    cy.apiGenerateToken(userName, password).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("token");
      token = res.body.token;
    });

    // 3) Confirmar autorização
    cy.apiIsAuthorized(userName, password).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body === true || res.body?.isAuthorized === true).to.be.true;
    });

    // 4) Listar livros e escolher 2
    cy.apiGetBooks().then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("books").and.to.be.an("array");
      const books = res.body.books;
      expect(books.length).to.be.greaterThan(1);
      chosenIsbns = books.slice(0, 2).map((b) => b.isbn);
    });

    // 5) Adicionar (alugar) 2 livros
    cy.then(() => {
      return cy.apiAddBooks(userId, token, chosenIsbns).then((res) => {
        expect([200, 201]).to.include(res.status);
      });
    });

    // 6) CONSULTAR USUÁRIO
    cy.then(() => {
      expect(userId, "userId").to.be.a("string").and.not.empty;
      expect(token, "token").to.be.a("string").and.not.empty;

      return cy.apiGetUser(userId, token).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property("books").and.to.be.an("array");
        const userIsbns = res.body.books.map((b) => b.isbn);
        expect(userIsbns).to.include.members(chosenIsbns);
      });
    });
  });
});
