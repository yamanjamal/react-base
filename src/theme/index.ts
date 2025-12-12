import type { Direction, Theme } from '@mui/material';
import { createTheme as createMUITheme, responsiveFontSizes } from '@mui/material/styles';
import { ColorSchemes, ModeUnion } from 'store/settingsStore';
import { BaseThemeOptions } from './BaseThemeOptions/index';
import { DefaultPalette } from './ColorPalettes/DefaultPalette';
import { PurplePalette } from './ColorPalettes/PurplePalette';
import { RedPalette } from './ColorPalettes/RedPalette';

type ThemeConfig = {
    direction: Direction;
    responsiveFontSizes?: boolean;
    mode: ModeUnion;
    colorSchemes: ColorSchemes;
};

export const createTheme = (config: ThemeConfig): Theme => {
    let chosenPalette;

    // this will stop the dark mood 
    // config.mode = 'light';

    switch (config.colorSchemes) {
        case 'purple':
            chosenPalette = PurplePalette(config.mode);
            break;
        case 'red':
            chosenPalette = RedPalette(config.mode);
            break;
        case 'default':
            chosenPalette = DefaultPalette(config.mode);
            break;
    }

    // BaseThemeStyles is for global styles
    let theme = createMUITheme(BaseThemeOptions(chosenPalette), {

        direction: config.direction,
    });

    if (config.responsiveFontSizes) theme = responsiveFontSizes(theme);

    return theme;
};
