
import { PaletteOptions, ThemeOptions, createTheme } from '@mui/material/styles';
import { breakpoints as _breakpoints } from './breakpoints';
import { typography as _typography } from './typography';

export const BaseThemeOptions = (_palette: PaletteOptions | undefined): ThemeOptions => {

  /**
   * Description 
   * - this line is to make the sure of the  `palette`, `typography`, `breakpoints` options in case one of it miss something 
   */
  const { palette, typography, breakpoints } = createTheme({ breakpoints: _breakpoints, typography: _typography, palette: _palette })

  return ({
    breakpoints, palette,
    typography,
    components: {
      MuiButton: {
        variants: [
          {
            props: {
              variant: 'outlined'
            },
            style: {
              borderRadius: 10,
              textTransform: 'capitalize',
              backgroundColor: palette.primary.contrastText,
              "&:hover": {
                backgroundColor: palette.primary.contrastText
              },
            },

          },

          {
            props: { variant: 'contained' },
            style: {
              borderRadius: 10,
              textTransform: 'capitalize',
            },
          },

        ],
      },

      MuiTableContainer: {
        styleOverrides: {
          root: {
            "::-webkit-scrollbar": {
              width: '10px',
              height: '8px',
              borderRadius: '50px'
            },

            "::-webkit-scrollbar-track": {
              backgroundColor: "#e2e2e2",
              borderRadius: "15px"
            },

            "::-webkit-scrollbar-thumb": {
              backgroundColor: "#c2c0c0",
              borderRadius: "15px"
            }
          }
        }
      },
      MuiTableHead: {


        styleOverrides: {
          root: {
            // ".MuiTableCell-root.MuiTableCell-head.MuiTableCell-stickyHeader": {
            //   backgroundColor: '#f8f9fa'
            // }

          },

        }
      }

    },

    //   MuiDialog: {
    //     styleOverrides: {
    //       root: {
    //         // '.MuiDialog-container .MuiPaper-root': {
    //         //   boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
    //         //   borderRadius: 8,
    //         //   width: '35%', // this one will be deleted in the end
    //         // },
    //       },
    //     },
    //   },
  })
}


