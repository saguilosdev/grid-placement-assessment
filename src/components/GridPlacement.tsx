import React, { useMemo } from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography
} from '@mui/material';
import NavigationIcon from '@mui/icons-material/Navigation';
import { parsePlacement } from '../lib/parsePlacement';
import type { Placement, Direction } from '../lib/types';

export interface GridPlacementProps {
  placementString: string;
  onError?: (message: string | null) => void;
}

const rotationForDirection = (direction: Direction): number => {
  switch (direction) {
    case 'NORTH':
      return 0;
    case 'EAST':
      return 90;
    case 'SOUTH':
      return 180;
    case 'WEST':
      return 270;
    default:
      return 0;
  }
};

const GridPlacement: React.FC<GridPlacementProps> = ({ placementString, onError }) => {
  const { placement, error } = useMemo(() => {
    try {
      const p = parsePlacement(placementString);
      return { placement: p, error: null as string | null };
    } catch (e: any) {
      return { placement: null as Placement | null, error: e.message as string };
    }
  }, [placementString]);

  if (onError) {
    onError(error);
  }

  const rows = [];
  for (let y = 4; y >= 0; y--) {
    const cells = [];
    for (let x = 0; x <= 4; x++) {
      const isOccupied = placement && placement.x === x && placement.y === y;
      cells.push(
        <TableCell
          key={`${x}-${y}`}
          align="center"
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            width: 56,
            height: 56,
            p: 0
          }}
          aria-label={`cell-${x}-${y}`}
        >
          {isOccupied && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                height: '100%',
                transform: `rotate(${rotationForDirection(placement.direction)}deg)`,
                transition: 'transform 150ms ease-out'
              }}
            >
              <NavigationIcon color="primary" sx={{ fontSize: 28 }} />
            </Box>
          )}
        </TableCell>
      );
    }
    rows.push(<TableRow key={y}>{cells}</TableRow>);
  }

  return (
    <Box>
      <Typography variant="body2" sx={{ mb: 1 }}>
        Bottom-left is (0,0). Top-right is (4,4).
      </Typography>
      <TableContainer>
        <Table size="small" aria-label="placement-grid">
          <TableBody>{rows}</TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default GridPlacement;
