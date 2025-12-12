import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import { Outlet } from "react-router-dom";
import { DashboardLayout } from "./components/DashboardLayout";
import ErrorBoundary from "./components/ErrorBoundary";

const ToolbarSpace = styled("div")(({ theme }) => ({
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

export default function DashboardComponent() {
  return (
    <Box sx={{ display: "flex" }}>
      <DashboardLayout />
      <Box component="main" sx={{ flexGrow: 1, p: 3, overflow: "hidden" }}>
        <ToolbarSpace />
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </Box>
    </Box>
  );
}
