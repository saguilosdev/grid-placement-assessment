import React from 'react';
import type { Preview } from '@storybook/react';
import { ThemeProviderWithToggle } from '../src/theme';
import { ErrorBoundary } from '../src/telemetry/ErrorBoundary';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProviderWithToggle>
        <ErrorBoundary>
          <Story />
        </ErrorBoundary>
      </ThemeProviderWithToggle>
    )
  ],
  parameters: {
    layout: 'centered'
  }
};

export default preview;
