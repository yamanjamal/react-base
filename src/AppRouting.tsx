import { AppRouterComponent } from "AppComponent";
// import "interceptors/http-request.interceptor";
// import "interceptors/http-response.interceptor";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from "react-router-dom";

import { SettingsDrawer } from "components/SettingsDrawer";
import { ar_messages } from "i18n/yup-locales";
import ShouldBeLogged from "middlewares/ShouldBeLogged";
import ShouldNotBeLogged from "middlewares/ShouldNotBeLogged";
import AuthRouting from "modules/auth/AuthRouting";
import StatusRouting from "modules/status/StatusRouting";
import { SplashPage } from "pages/SplashPage";
import { lazy, Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router-dom";
import { defaultLocale, setLocale } from "yup";

const DashboardRouting = lazy(
  () => import("modules/dashboard/DashboardRouting")
);


export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<AppRouterComponent />}>
      <Route
        path="/*"
        element={
          <ShouldNotBeLogged>
            <AuthRouting />
          </ShouldNotBeLogged>
        }
      />

      <Route
        path="dashboard/*"
        element={
          <ShouldBeLogged>
            <Suspense fallback={<SplashPage />}>
              <DashboardRouting />
            </Suspense>
          </ShouldBeLogged>
        }
      />

      <Route path="status/*" element={<StatusRouting />} />
      <Route path="/*" element={<Navigate to="/status/404" />} />

    </Route>
  )
);




const AppRouting = () => {

  const {
    i18n: { language: lang },
  } = useTranslation();

  useEffect(() => {
    setLocale(lang === "ar" ? ar_messages : defaultLocale);
  }, [lang]);
  return <>
    <SettingsDrawer />
    <RouterProvider router={router} />;
  </>


};

// *** IMPORTANT ***
// THIS FUNCTION IS BEING TESTED DO NOT USE IT IN PRODUCTION
// BECAUSE IT IN NOT READY YET !!!
// const AppBlock = /* @optimize */ block((props) => (
//   <div>
//     <App />
//   </div>
// ));
// export default AppBlock;

export default AppRouting;
