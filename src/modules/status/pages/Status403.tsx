import HomeIcon from "@mui/icons-material/Home";
import { Button } from "@mui/material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Status403Svg from "../components/Status403Svg";
import { StyledStatusDiv } from "../components/StyledStatusDiv";
import { statusCounter } from "../components/statusCounter";

const Status403 = () => {
  useEffect(function () {
    statusCounter(["4", "0", "3"]);
  }, []);
  const navigation = useNavigate();
  return (
    <>
      <StyledStatusDiv className="w-full h-screen flex-col flex items-center justify-center select-none">
        <div
          className="  -mt-20 flex
         items-end w-2/4 relative "
        >
          <Status403Svg />
        </div>
        <h2>You do not have access to this page or resource</h2>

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

export default Status403;
