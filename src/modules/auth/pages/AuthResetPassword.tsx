import { Button, Stack, TextField, Typography } from "@mui/material";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { ProtectedTextField } from "components/bootstraped/ProtectedTextField";
import { toast } from "react-toastify";
import * as yup from "yup";
const ResetPasswordFormSchema = yup
  .object({
    email: yup.string().email().required().label("Email"),
    password: yup.string().required().label("Password"),
    passwordConfirmation: yup
      .string()
      .oneOf([yup.ref("password"), undefined], "The passwords are not a match")
      .required()
      .label("Password confirmation"),
  })
  .required();

type ResetPasswordForm = yup.InferType<typeof ResetPasswordFormSchema>;

const AuthResetPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordForm>({
    resolver: yupResolver(ResetPasswordFormSchema),
  });

  const onSubmit = (data: ResetPasswordForm) => {
    toast.success("Thank you");
  };

  return (
    <div className=" flex justify-evenly items-center  ">
      <Stack
        sx={{
          px: 5,
          pb: 5,
          pt: 2,
          boxShadow: 3,
          backgroundColor: "white",
          borderRadius: 2,
          width: "30%",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Reset Password
        </Typography>

        <Stack rowGap={3} marginTop={3} alignItems="start" sx={{ mx: 1 }}>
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
          <ProtectedTextField
            variant="standard"
            fullWidth
            size="small"
            label="Password Confirmation"
            {...register("passwordConfirmation")}
            helperText={
              errors.passwordConfirmation?.message?.toString() ??
              "Enter Your Password Confirmation"
            }
            error={!!errors.passwordConfirmation?.message}
          />

          <Button
            type="button"
            onClick={() => handleSubmit(onSubmit)()}
            variant="contained"
          >
            Reset
          </Button>
        </Stack>
      </Stack>
    </div>
  );
};

export default AuthResetPassword;
