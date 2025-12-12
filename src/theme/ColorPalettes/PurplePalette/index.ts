import { ThemeOptions } from '@mui/material';
import { DarkPurplePaletteOptions } from './DarkPurplePaletteOptions';
import { LightPurplePaletteOptions } from './LightPurplePaletteOptions';

export const PurplePalette = (mode: 'light' | 'dark') => {
  const PurpleTheme: ThemeOptions = {
    palette:
      mode === 'light' ? LightPurplePaletteOptions : DarkPurplePaletteOptions,
  };

  return PurpleTheme.palette;
};
