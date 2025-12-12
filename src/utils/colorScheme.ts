import { ColorSchemes } from '../store/settingsStore';

export const colorSchemaUtility = {
  storeColorSchema: (colorSchemes: ColorSchemes) => {
    localStorage.setItem('colorSchemes', colorSchemes);
  },

  getColorSchema: () => {
    if (localStorage.getItem('colorSchemes')) {
      return localStorage.getItem('colorSchemes') as ColorSchemes;
    } else {
      return 'default';
    }
  }
};
