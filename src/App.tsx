import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  TextField,
  Button,
  Box,
  Paper,
  Alert,
  Stack
} from '@mui/material';
import GridPlacement from './components/GridPlacement';
import { useColorMode } from './theme';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const App: React.FC = () => {
  const [input, setInput] = useState('1,1 NORTH');
  const [submitted, setSubmitted] = useState('1,1 NORTH');
  const [error, setError] = useState<string | null>(null);
  const { mode, toggleColorMode } = useColorMode();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(input.trim());
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Grid Placement Visualizer
          </Typography>
          <Button
            color="inherit"
            onClick={toggleColorMode}
            startIcon={mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          >
            {mode === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Enter placement
            </Typography>
            <Typography variant="body2" gutterBottom>
              Format: <code>x,y DIRECTION</code> where <code>x</code> and <code>y</code> are between 0 and 4 and{' '}
              <code>DIRECTION</code> is one of <code>NORTH</code>, <code>EAST</code>, <code>SOUTH</code>,{' '}
              <code>WEST</code>. Bottom-left is <code>0,0</code> (South West).
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <TextField
                fullWidth
                label="Placement"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., 2,3 EAST"
              />
              <Button type="submit" variant="contained">
                Visualize
              </Button>
            </Box>
            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Grid
            </Typography>
            <GridPlacement placementString={submitted} onError={setError} />
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
};

export default App;
