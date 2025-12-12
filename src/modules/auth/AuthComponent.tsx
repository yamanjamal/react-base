import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Tsparticles from "components/shared/Tsparticles";
import { Fragment } from "react";
import { Outlet } from "react-router-dom";

export const StyledSection = styled("section")(({ theme }) => ({
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}));

const AuthComponent = () => {
  return (
    <Fragment>
      <Tsparticles />
      <StyledSection
        className="   min-h-screen 
     overflow-hidden flex flex-col justify-between 
     py-4  px-3 lg:px-6"
      >
        <div className=" flex justify-start   text-light text-3xl">
          <img
            className="    h-20 w-40 object-contain"
            src="/logo.png"
            alt=""
          />
        </div>

        <Outlet />

        <div className="flex flex-col xl:flex-row  justify-around     text-light py-4">
          <div className=" flex  gap-x-2">
            <Typography color="text.light" variant="body2">
              @{new Date().getFullYear()}, React
            </Typography>
            <Typography color="text.info" variant="body2" component={'a'} href="https://gitlab.com/mayar4ki" target="_blank">
            Mayar
            </Typography>
          </div>

          <div className="flex   flex-row  gap-x-4">
            <Typography color="text.light" variant="body2">
              Simple
            </Typography>
            <Typography color="text.light" variant="body2">
              Blog
            </Typography>
            <Typography color="text.light" variant="body2">
              License
            </Typography>
          </div>
        </div>
      </StyledSection>
    </Fragment>
  );
};

export default AuthComponent;
