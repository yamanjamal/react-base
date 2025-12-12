
import {
  BrowserRouterWrapper,
  LocalizationProviderWrapper,
  QueryClientProviderWrapper,
  RTLProviderWrapper,
  ThemeProviderWrapper,
  ToastifyWrapper
} from "components/providers";
import { Outlet } from "react-router-dom";



export const AppRouterComponent = () => {
  return (
    <BrowserRouterWrapper>
      <QueryClientProviderWrapper>
        <RTLProviderWrapper>
          <ThemeProviderWrapper>
            <ToastifyWrapper>
              <LocalizationProviderWrapper>
                <Outlet />
              </LocalizationProviderWrapper>
            </ToastifyWrapper>
          </ThemeProviderWrapper>
        </RTLProviderWrapper>
      </QueryClientProviderWrapper>
    </BrowserRouterWrapper>
  );
};
