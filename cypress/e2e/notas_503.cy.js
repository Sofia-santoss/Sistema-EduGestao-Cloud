describe('Lançamento de notas com erro 503', () => {
  it('mostra mensagem de erro e não trava a tela', () => {
    cy.intercept('POST', '**/api/notas', {
      statusCode: 503,
      body: { erro: 'Serviço indisponível' }
    }).as('salvarNotas');

    cy.visit('http://localhost:5500/public');
    cy.get('#nota-aluno').type('7.5');
    cy.get('#btn-salvar-notas').click();

    cy.wait('@salvarNotas');

    cy.get('#mensagem-erro')
      .should('be.visible')
      .and('contain', 'Não foi possível salvar as notas');

    // a tela não travou, o botão continua clicável
    cy.get('#btn-salvar-notas').should('not.be.disabled');
  });
});
