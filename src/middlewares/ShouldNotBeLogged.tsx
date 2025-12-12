import { Navigate } from "react-router-dom";
import { authUtility } from "utils/auth";

const ShouldNotBeLogged = ({ children }: { children: JSX.Element }) => {
  return children;

  if (authUtility.hasToken()) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ShouldNotBeLogged;
