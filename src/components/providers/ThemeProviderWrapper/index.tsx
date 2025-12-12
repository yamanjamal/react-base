import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { useMemo } from "react";
import { settingsStore } from "store/settingsStore";
import { createTheme } from "theme";
import { shallow } from "zustand/shallow";

export const ThemeProviderWrapper = ({
  children,
}: {
  children: JSX.Element;
}) => {
  const [direction, mode, responsiveFontSizes, colorSchemes] = settingsStore(
    (state) => [
      state.direction,
      state.mode,
      state.responsiveFontSizes,
      state.colorSchemes,
    ],
    shallow
  );

  const theme = useMemo(
    () =>
      createTheme({
        direction,
        mode,
        responsiveFontSizes,
        colorSchemes,
      }),
    [direction, mode, responsiveFontSizes, colorSchemes]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
