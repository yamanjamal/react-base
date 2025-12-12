import RefreshIcon from "@mui/icons-material/Refresh";
import { Box, Button } from "@mui/material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StyledStatusDiv } from "../components/StyledStatusDiv";
import { statusCounter } from "../components/statusCounter";

const Status500 = () => {
  const navigation = useNavigate();
  useEffect(function () {
    statusCounter(["5", "0", "0"]);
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
        <h2>There was an error, please try again later</h2>
        <h2>
          The server encountered an internal error and was not able to complete
          your request
        </h2>

        <Button
          startIcon={<RefreshIcon />}
          onClick={() => {
            navigation("/");
          }}
          variant="contained"
          sx={{ mt: 6 }}
        >
          Try again
        </Button>
      </StyledStatusDiv>
    </>
  );
};

export default Status500;
