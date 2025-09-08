Cypress.Commands.add("apiCreateUser", (userName, password) => {
  return cy.request({
    method: "POST",
    url: "/Account/v1/User",
    body: { userName, password },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiGenerateToken", (userName, password) => {
  return cy.request({
    method: "POST",
    url: "/Account/v1/GenerateToken",
    body: { userName, password },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiIsAuthorized", (userName, password) => {
  return cy.request({
    method: "POST",
    url: "/Account/v1/Authorized",
    body: { userName, password },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiGetBooks", () => {
  return cy.request({
    method: "GET",
    url: "/BookStore/v1/Books",
  });
});

Cypress.Commands.add("apiAddBooks", (userId, token, isbns) => {
  return cy.request({
    method: "POST",
    url: "/BookStore/v1/Books",
    headers: { Authorization: `Bearer ${token}` },
    body: {
      userId,
      collectionOfIsbns: isbns.map((isbn) => ({ isbn })),
    },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiGetUser", (userId, token) => {
  return cy.request({
    method: "GET",
    url: `/Account/v1/User/${userId}`,
    headers: { Authorization: `Bearer ${token}` },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiDeleteAllBooks", (userId, token) => {
  return cy.request({
    method: "DELETE",
    url: `/BookStore/v1/Books?UserId=${userId}`,
    headers: { Authorization: `Bearer ${token}` },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiDeleteUser", (userId, token) => {
  return cy.request({
    method: "DELETE",
    url: `/Account/v1/User/${userId}`,
    headers: { Authorization: `Bearer ${token}` },
    failOnStatusCode: false,
  });
});
