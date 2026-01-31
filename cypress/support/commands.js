Cypress.Commands.add('accessUserCreatePage', () => {
  cy.visit('http://localhost:5400')

  cy.contains('button', 'Novo Usuário')
    .should('be.visible')
    .click()
})