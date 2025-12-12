import HomeIcon from "@mui/icons-material/Home";
import { Box, Button } from "@mui/material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StyledStatusDiv } from "../components/StyledStatusDiv";
import { statusCounter } from "../components/statusCounter";
const Status404 = () => {
  const navigation = useNavigate();
  useEffect(function () {
    statusCounter(["4", "0", "4"]);
  }, []);
  return (
    <>
      <StyledStatusDiv className="w-full h-screen flex-col flex items-center justify-center select-none">
        <Box sx={{ position: "relative", zoom: { xs: 0.5, lg: 1 } }}>
          <div className="clip">
            <div className="shadow-digit">
              <span className="digit thirdDigit">0</span>
            </div>
          </div>
          <div className="clip">
            <div className="shadow-digit">
              <span className="digit secondDigit">0</span>
            </div>
          </div>
          <div className="clip">
            <div className="shadow-digit">
              <span className="digit firstDigit">0</span>
            </div>
          </div>
        </Box>
        <h2>The page you were looking for doesn't exist.</h2>

        <Button
          startIcon={<HomeIcon />}
          onClick={() => {
            navigation("/");
          }}
          variant="contained"
          sx={{ mt: 6 }}
        >
          Go to home page
        </Button>
      </StyledStatusDiv>
    </>
  );
};

export default Status404;
