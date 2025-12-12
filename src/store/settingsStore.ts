import { Direction } from '@mui/material';
import { colorModeUtility } from 'utils/colorMode';
import { colorSchemaUtility } from 'utils/colorScheme';
import { create } from 'zustand';

export type ModeUnion = 'light' | 'dark';
export type ColorSchemes = 'default' | 'red' | 'purple';

interface SettingsState {
  direction: Direction;
  responsiveFontSizes: boolean;
  mode: ModeUnion;
  colorSchemes: ColorSchemes;
}

interface SettingsActions {
  setDirection: (dir: Direction) => void;
  setResponsiveFontSizes: (resFont: boolean) => void;
  setMode: (mode: ModeUnion) => void;
  setColorSchemes: (theme: ColorSchemes) => void;
}

export const settingsStore = create<SettingsState & SettingsActions>((set) => ({
  direction: 'ltr',
  responsiveFontSizes: true,
  mode: colorModeUtility.getColorMode(),
  colorSchemes: colorSchemaUtility.getColorSchema(),

  setDirection: (dir) => set(() => ({ direction: dir })),
  setResponsiveFontSizes: (resFont) =>
    set(() => ({ responsiveFontSizes: resFont })),
  setMode: (mode) => {
    set(() => ({ mode: mode }));
    colorModeUtility.storeColorMode(mode);
  },

  setColorSchemes: (colorSchemes) => {
    set(() => ({ colorSchemes }));
    colorSchemaUtility.storeColorSchema(colorSchemes);
  },
}));
