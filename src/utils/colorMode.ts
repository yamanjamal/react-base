import { ModeUnion } from '../store/settingsStore';

export const colorModeUtility = {
  storeColorMode: (mode: ModeUnion) => {
    localStorage.setItem('mode', mode);
  },

  getColorMode: () => {
    if (localStorage.getItem('mode')) {
      return localStorage.getItem('mode') as ModeUnion;
    } else {
      return 'light';
      // return window.matchMedia('(prefers-color-scheme: dark)').matches
      //   ? 'dark'
      //   : 'light';
    }
  }

};

