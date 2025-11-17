import React from 'react';
import { render, screen } from '@testing-library/react';
import GridPlacement from './GridPlacement';

describe('GridPlacement', () => {
  it('renders the icon at the correct cell', () => {
    render(<GridPlacement placementString="2,3 NORTH" />);
    const cell = screen.getByLabelText('cell-2-3');
    expect(cell.querySelector('svg')).toBeInTheDocument();
  });

  it('renders empty cells elsewhere', () => {
    render(<GridPlacement placementString="1,1 EAST" />);
    const emptyCell = screen.getByLabelText('cell-0-0');
    expect(emptyCell.querySelector('svg')).toBeNull();
  });
});
