import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import SettingsIcon from "@mui/icons-material/Settings";
import { ButtonBase, FormControlLabel, Portal } from "@mui/material";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { settingsStore } from "../store/settingsStore";

import arFlag from "assets/images/flagsImages/arFlag.png";
import chFlag from "assets/images/flagsImages/chFlag.webp";
import enFlag from "assets/images/flagsImages/enFlag.png";

export const GradientButton = styled(Button)(({ theme }) => ({
  borderRadius: "30px 30px 0px 30px",
  padding: 6,
  minWidth: 20,
  // svg: {
  //   animation: " spin 10s linear infinite",
  //   "@keyframes spin": {
  //     from: {
  //       transform: "rotate(0deg)",
  //     },
  //     to: {
  //       transform: "rotate(360deg)",
  //     },
  //   },
  // },
  // "&:hover": {
  //   svg: {
  //     animation: " spin 10s linear infinite",
  //     "@keyframes spin": {
  //       from: {
  //         transform: "rotate(0deg)",
  //       },
  //       to: {
  //         transform: "rotate(360deg)",
  //       },
  //     },
  //   },
  // },
}));

export const SettingsDrawer = () => {
  const [open, setOpen] = useState<boolean>(false);

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setOpen(open);
    };

  const [
    setMode,
    mode,
    setDirection,
    direction,
    setColorSchemes,
    responsiveFontSizes,
    setResponsiveFontSizes,
  ] = settingsStore((state) => [
    state.setMode,
    state.mode,
    state.setDirection,
    state.direction,
    state.setColorSchemes,
    state.responsiveFontSizes,
    state.setResponsiveFontSizes,
  ]);

  const { t, i18n } = useTranslation();

  return (
    <>
      <GradientButton
        sx={{ zIndex: 50, position: "fixed", top: 350, right: 10 }}
        onClick={toggleDrawer(true)}
        variant="contained"
      >
        <SettingsIcon />
      </GradientButton>
      <Portal>
        <Drawer
          sx={{ zIndex: (t) => t.zIndex.drawer + 2 }}
          anchor={"right"}
          open={open}
          onClose={toggleDrawer(false)}
        >
          <div className="  py-3 flex justify-center ">
            <Typography variant="subtitle1">Settings</Typography>
          </div>

          <Divider variant="middle" />
          <div className=" flex flex-col  border  mt-3 py-2 mx-4 rounded-lg">
            <Typography variant="subtitle1" textAlign="center">
              Theme
            </Typography>
            <div className=" w-full flex mt-2  justify-evenly ">
              <div
                onClick={() => setColorSchemes("default")}
                className=" flex  flex-col items-center "
              >
                <div className=" bg-blue-400 hover:bg-blue-500 w-14 h-14 rounded-lg cursor-pointer"></div>
                <Typography variant="subtitle2">Default</Typography>
              </div>

              <div
                onClick={() => setColorSchemes("red")}
                className=" flex  flex-col items-center "
              >
                <div className=" bg-red-400 hover:bg-red-500 w-14 h-14 rounded-lg cursor-pointer"></div>
                <Typography variant="subtitle2">Red</Typography>
              </div>

              <div
                onClick={() => setColorSchemes("purple")}
                className=" flex  flex-col items-center "
              >
                <div className=" bg-purple-400 hover:bg-purple-500 w-14 h-14 rounded-lg cursor-pointer"></div>
                <Typography variant="subtitle2">Purple</Typography>
              </div>
            </div>
            <Divider variant="middle" sx={{ mt: 1 }} />
            <div className=" px-4 flex flex-col mt-2 ">
              <FormControlLabel
                control={
                  <Switch
                    checked={responsiveFontSizes}
                    onChange={() => {
                      setResponsiveFontSizes(!responsiveFontSizes);
                    }}
                  />
                }
                label={
                  <Typography color="text.primary" variant="subtitle2">
                    Responsive Font
                  </Typography>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={direction === "rtl"}
                    onChange={() => {
                      setDirection(direction === "rtl" ? "ltr" : "rtl");
                    }}
                  />
                }
                label={
                  <Typography
                    color="text.primary"
                    sx={{ textTransform: "uppercase" }}
                    variant="subtitle2"
                  >
                    {direction}
                  </Typography>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={mode === "dark"}
                    onChange={() => {
                      setMode(mode === "dark" ? "light" : "dark");
                    }}
                  />
                }
                label={
                  <Typography
                    color="text.primary"
                    sx={{
                      textTransform: "capitalize",
                      "& .MuiSvgIcon-root": {
                        color: "primary.main",
                      },
                    }}
                    variant="subtitle2"
                  >
                    {mode}{" "}
                    {mode === "dark" ? <DarkModeIcon /> : <LightModeIcon />}
                  </Typography>
                }
              />
            </div>
          </div>

          <div className=" flex flex-col items-center border mt-3   py-2 mx-4 rounded-lg">
            <Typography variant="subtitle1">Languages</Typography>
            <div className=" w-full flex mt-2  justify-evenly ">
              {[
                {
                  code: "ch",
                  flag: chFlag,
                  name: "中文",
                },
                {
                  code: "en",
                  flag: enFlag,
                  name: "English",
                },
                {
                  code: "ar",
                  flag: arFlag,
                  name: "العربية",
                },
              ].map((lng) => (
                <ButtonBase
                  key={lng.code}
                  onClick={() => i18n.changeLanguage(lng.code)}
                  className={`flex flex-col items-center gap-1  `}
                  sx={{
                    textTransform: "capitalize",
                    borderRadius: 2,
                    p: 1,
                    ...(i18n.language === lng.code ? { boxShadow: 1 } : {}),
                  }}
                >
                  <img
                    src={lng.flag}
                    alt="ch"
                    className=" w-11 h-7 rounded-lg "
                  />
                  <Typography variant="subtitle2" color="text.primary">
                    {lng.name}
                  </Typography>
                </ButtonBase>
              ))}
            </div>

            <Typography variant="subtitle1" sx={{ mt: 1 }}>
              {t("welcome")}
            </Typography>
          </div>
        </Drawer>
      </Portal>
    </>
  );
};
