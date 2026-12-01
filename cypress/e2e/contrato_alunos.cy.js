describe('Contrato da API de alunos', () => {
  it('GET /api/alunos/:id mantém o contrato', () => {
    cy.request('GET', 'http://localhost:3000/api/alunos/1').then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('frequenciaPercentual');
      expect(res.body.frequenciaPercentual).to.be.a('number');
    });
  });
});
