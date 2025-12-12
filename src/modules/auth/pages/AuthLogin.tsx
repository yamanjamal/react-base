import { Button, Stack, TextField, Typography } from "@mui/material";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { ProtectedTextField } from "components/bootstraped/ProtectedTextField";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
const loginFormSchema = yup
  .object({
    email: yup.string().email().required().label("Email"),
    password: yup.string().required().label("Password"),
  })
  .required();

type LoginForm = yup.InferType<typeof loginFormSchema>;

const AuthLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: yupResolver(loginFormSchema),
  });

  const navigate = useNavigate();

  const onSubmit = (data: LoginForm) => {
    toast.success("Welcome back", {
      role: "slide",
    });

    navigate("/dashboard");
  };

  return (
    <div className=" flex justify-evenly   ">


      <div style={{ flexGrow: 6 }} />
      <Stack
        sx={{
          flexGrow: 1,
          px: 5,
          pb: 5,
          pt: 2,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: (t) => t.palette.background.paper,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Login
        </Typography>

        <Stack rowGap={3} marginTop={3} alignItems="start">
          <TextField
            variant="standard"
            fullWidth
            size="small"
            label="Email Address"
            {...register("email")}
            helperText={errors.email?.message?.toString() ?? "Enter Your Email"}
            error={!!errors.email?.message}
          />

          <ProtectedTextField
            variant="standard"
            fullWidth
            size="small"
            label="Password"
            {...register("password")}
            helperText={
              errors.password?.message?.toString() ?? "Enter Your Password"
            }
            error={!!errors.password?.message}
          />

          <Button
            type="button"
            onClick={() => handleSubmit(onSubmit)()}
            variant="contained"
          >
            Login
          </Button>
          <Typography
            whiteSpace="nowrap"
            variant="body2"
            component={Link}
            to="/set-password"
          >
            Forgot password?
          </Typography>
        </Stack>
      </Stack>
      <div style={{ flexGrow: 1 }} />

    </div >

  );
};

export default AuthLogin;
