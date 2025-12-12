import { Portal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import { SplashPage } from "pages/SplashPage";

const BackdropLoader = ({ loading }: { loading: boolean }) => {
  return (
    <>
      {loading && (
        <Portal disablePortal>
          <Backdrop
            sx={{
              zIndex: (theme) => theme.zIndex.drawer + 1,
              borderRadius: 5,
              mb: 2,
              backgroundColor: "#00000005",
              backdropFilter: "saturate(50%) blur(10px)",
              // backdropFilter: "saturate(0%) blur(0.8px)",
            }}
            open={true}
          >
            <SplashPage />
            {/* <CircularProgress color="inherit" /> */}
          </Backdrop>
        </Portal>
      )}
    </>
  );
};

export default BackdropLoader;
