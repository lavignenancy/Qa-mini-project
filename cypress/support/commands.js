Cypress.Commands.add('loginViaUi', (username, password) => {
  cy.get('input#username').type(username);
  cy.get('input#password').type(password);
  cy.get('button[type="submit"]').click();
});
