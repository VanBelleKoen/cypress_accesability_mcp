describe('Visit both demo pages', () => {
  it('visits the accessible page', () => {
    cy.visit('index.html');
    cy.contains('Accessible Meadow').should('be.visible');
  });

  it('visits the nightmare page', () => {
    cy.visit('nightmare.html');
    cy.contains('Welcome To The Maze').should('be.visible');
  });
});