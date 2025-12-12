import { useResolver } from "hooks/useResolver";
import { SplashPage } from "pages/SplashPage";
import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardComponent from "./DashboardComponent";
import { Home } from "./pages/Home";

const ProductRouting = lazy(() => import("modules/product/ProductRouting"));

const DashboardRouting = () => {
  const { appReady } = useResolver();

  if (!appReady) return <SplashPage />;
  return (
    <Routes>
      <Route path="/" element={<DashboardComponent />}>
        {/*--- children ---*/}

        <Route
          path="/"
          element={<Suspense fallback={<SplashPage />} children={<Home />} />}
        />

        <Route
          path="products/*"
          element={
            <Suspense fallback={<SplashPage />} children={<ProductRouting />} />
          }
        />

        <Route path="/*" element={<Navigate to="/status/404" />} />
      </Route>
    </Routes>
  );
};

export default DashboardRouting;
