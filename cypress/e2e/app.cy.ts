describe('Grid Placement app', () => {
  it('renders and updates placement', () => {
    cy.visit('/');
    cy.contains('Grid Placement Visualizer');
    cy.get('input[placeholder="e.g., 2,3 EAST"]').as('input');
    cy.get('@input').clear().type('3,4 EAST');
    cy.contains('button', 'Visualize').click();
    cy.get('[aria-label="cell-3-4"] svg').should('exist');
  });

  it('shows error on invalid input', () => {
    cy.visit('/');
    cy.get('input[placeholder="e.g., 2,3 EAST"]').as('input');
    cy.get('@input').clear().type('10,10 UP');
    cy.contains('button', 'Visualize').click();
    cy.contains('Coordinates must be between 0 and 4.').should('exist');
  });
});
