describe('E2E - Cadastro de Usuário', () => {

  beforeEach(() => {
    cy.accessUserCreatePage()
  })

  it('Deve cadastrar usuário com dados válidos', () => {
    cy.get('input[placeholder="Nome"]').type('Usuário Teste')
    cy.get('input[placeholder="Email"]').type('usuario@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')
    cy.get('input[placeholder="Cidade de nascimento"]').type('São Paulo')
    cy.get('input[placeholder="Data de nascimento"]').type('1999-01-01')

    cy.get('input[placeholder="Empresas"]').type('Empresa 3')
    cy.contains('li', 'Empresa 3').click()

    // fecha o dropdown
    cy.get('input[placeholder="Nome"]').click()

    cy.contains('Salvar').click()

    cy.contains('Novo Usuário').should('be.visible')


  })

  it('Não deve permitir cadastro sem nome', () => {
    cy.get('input[placeholder="Email"]').type('usuario@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')

    cy.contains('Salvar').click()

    cy.get('input[placeholder="Nome"]').should('be.visible')

  })

  it('Não deve permitir cadastro sem empresa selecionada (bug conhecido)', () => {
    cy.accessUserCreatePage()

    cy.get('input[placeholder="Nome"]').type('Usuário Teste')
    cy.get('input[placeholder="Email"]').type('usuario@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')

    cy.contains('Salvar').click()

    // BUG IDENTIFICADO:
    // O sistema retorna para a home ao invés de permitir a correção do campo empresa
    cy.url().should('eq', 'http://localhost:5400/')
  })

  it('Não deve permitir cadastro sem telefone (bug conhecido)', () => {
    cy.accessUserCreatePage()

    cy.get('input[placeholder="Nome"]').type('Usuário Teste')
    cy.get('input[placeholder="Email"]').type('usuario@teste.com')
    cy.get('input[placeholder="Data de nascimento"]').type('1999-01-01')

    // BUG IDENTIFICADO:
    // Dropdown de empresas sobrepõe o botão Salvar
    cy.contains('Salvar').click({ force: true })

    // Sistema permite avançar indevidamente ou redireciona
    cy.url().should('not.include', '/user/create')
  })

  it('Não atualiza a listagem imediatamente após cadastro (bug conhecido)', () => {
    cy.accessUserCreatePage()

    cy.get('input[placeholder="Nome"]').type('Usuário Delay')
    cy.get('input[placeholder="Email"]').type('delay@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')
    cy.get('input[placeholder="Cidade de nascimento"]').type('São Paulo')
    cy.get('input[placeholder="Data de nascimento"]').type('1999-01-01')
    cy.get('input[placeholder="Empresas"]').type('Empresa')

    cy.contains('Salvar').click({ force: true })

    // Sistema retorna para listagem
    cy.url().should('include', '/')

    // BUG: usuário não aparece imediatamente
    cy.contains('Usuário Delay').should('not.exist')
  })

  it('Exibe sucesso ao excluir usuário, mas mantém usuário na listagem (bug conhecido)', () => {
    cy.visit('http://localhost:5400')

    cy.get('img[alt="delete"]')
      .first()
      .parent('button')
      .click()

    // Valida o modal de sucesso
    cy.contains('Sucesso!').should('be.visible')
    cy.contains('Usuário deletado com sucesso!').should('be.visible')

    // Fecha o modal
    cy.contains('OK').click()

    // BUG: usuário continua na listagem
    cy.get('img[alt="delete"]').should('exist')
  })

  
})