import { ThemeOptions } from '@mui/material';
import { DarkDefaultPaletteOptions } from './DarkDefaultPaletteOptions';
import { LightDefaultPaletteOptions } from './LightDefaultPaletteOptions';

export const DefaultPalette = (mode: 'light' | 'dark') => {
  const DefaultTheme: ThemeOptions = {
    palette:
      mode === 'light' ? LightDefaultPaletteOptions : DarkDefaultPaletteOptions,
  };

  return DefaultTheme.palette;
};
