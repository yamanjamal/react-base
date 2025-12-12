import { useTheme } from "@mui/material";
import { DivProps } from "interfaces/common";

export const PointsLoader = (p: DivProps) => {
  const {
    palette: {
      primary: { main },
    },
  } = useTheme();
  return (
    <div className="lds-ellipsis" {...p}>
      <div style={{ background: main }}></div>
      <div style={{ background: main }}></div>
      <div style={{ background: main }}></div>
      <div style={{ background: main }}></div>
    </div>
  );
};
