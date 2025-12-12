import { Navigate, Route, Routes } from "react-router-dom";
import Status403 from "./pages/Status403";
import Status404 from "./pages/Status404";
import Status500 from "./pages/Status500";
import Status502 from "./pages/Status502";
import Status503 from "./pages/Status503";
import AuthComponent from "./StatusComponent";

const StatusRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<AuthComponent></AuthComponent>}>
        <Route path="/404" element={<Status404 />} />
        <Route path="/500" element={<Status500 />} />
        <Route path="/503" element={<Status503 />} />
        <Route path="/502" element={<Status502 />} />
        <Route path="/403" element={<Status403 />} />

        {/* todo make those */}
        {/* <Route path="/maintenance" element={<Page />} />
        <Route path="/coming-soon" element={<Page />} /> */}
      </Route>

      <Route path="/*" element={<Navigate to="/status/404" />} />
    </Routes>
  );
};

export default StatusRouting;
