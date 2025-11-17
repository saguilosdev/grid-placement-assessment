import React from 'react';
import GridPlacement from '../../src/components/GridPlacement';

describe('<GridPlacement />', () => {
  it('renders icon at given placement', () => {
    cy.mount(<GridPlacement placementString="1,1 NORTH" />);
    cy.get('[aria-label="cell-1-1"] svg').should('exist');
  });
});
