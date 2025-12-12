import { Navigate, Route, Routes } from "react-router-dom";
import AuthComponent from "./AuthComponent";
import AuthLogin from "./pages/AuthLogin";
import AuthResetPassword from "./pages/AuthResetPassword";

const AuthRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<AuthComponent />}>
        <Route path="/" element={<AuthLogin />} />
        <Route path="/login" element={<AuthLogin />} />
        <Route path="/set-password" element={<AuthResetPassword />} />
      </Route>

      <Route path="/*" element={<Navigate to="/status/404" />} />
    </Routes>
  );
};

export default AuthRouting;
