import { Navigate, useLocation } from "react-router-dom";
import { authUtility } from "utils/auth";

const ShouldBeLogged = ({ children }: { children: JSX.Element }) => {
  return children;

  let location = useLocation();

  if (!authUtility.hasToken()) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to when they were redirected. This allows us to send them
    // along to that page after they login, which is a nicer user experience
    // than dropping them off on the home page.
    return <Navigate to="/" state={location.pathname} replace />;
  }

  return children;
};

export default ShouldBeLogged;
