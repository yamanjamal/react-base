import { ThemeOptions } from '@mui/material';
import { DarkRedPaletteOptions } from './DarkRedPaletteOptions';
import { LightRedPaletteOptions } from './LightRedPaletteOptions';

export const RedPalette = (mode: 'light' | 'dark') => {
  const RedTheme: ThemeOptions = {
    palette: mode === 'light' ? LightRedPaletteOptions : DarkRedPaletteOptions,
  };

  return RedTheme.palette;
};
