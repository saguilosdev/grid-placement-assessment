import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import GridPlacement from './GridPlacement';

const meta: Meta<typeof GridPlacement> = {
  title: 'Components/GridPlacement',
  component: GridPlacement,
  args: {
    placementString: '2,2 NORTH'
  }
};

export default meta;

type Story = StoryObj<typeof GridPlacement>;

export const CenterNorth: Story = {
  args: {
    placementString: '2,2 NORTH'
  }
};

export const BottomLeftSouth: Story = {
  args: {
    placementString: '0,0 SOUTH'
  }
};

export const TopRightWest: Story = {
  args: {
    placementString: '4,4 WEST'
  }
};

export const InvalidInput: Story = {
  args: {
    placementString: '10,10 UP'
  }
};
