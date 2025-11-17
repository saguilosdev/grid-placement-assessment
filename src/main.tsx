import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProviderWithToggle } from './theme';
import { ErrorBoundary } from './telemetry/ErrorBoundary';
import { initSentry } from './telemetry/sentry';

initSentry();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeProviderWithToggle>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </ThemeProviderWithToggle>
  </React.StrictMode>
);
