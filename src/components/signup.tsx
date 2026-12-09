import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import { Input } from "../components/common/input";
import { useForm } from "@tanstack/react-form";
import { isValidEmail, isStrongPassword } from "../utils/util";
import { FormActions } from "./common/formActions";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createAccount } from "../services/authenticationService";

type ISignupState = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};
const initialState: ISignupState = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

export const Signup = () => {
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: createAccount,
    onSuccess: () => {
      navigate("/incomes");
    },
  });

  const form = useForm({
    defaultValues: initialState,
    onSubmit: async (formData) => {
      const values = formData.value;
      if (values) {
        mutation.mutate(values);
      }
    },
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: { xs: 2, sm: 4 },
        background:
          "radial-gradient(circle at 85% 15%, #e1eef9 0, transparent 30%), #f3f7fb",
      }}
    >
      <Typography
        component="h1"
        sx={{
          fontSize: "1.5rem",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          color: "#477eaf",
        }}
      >
        Finance Easy
      </Typography>

      <Paper
        sx={{
          width: "100%",
          maxWidth: "420px",
          padding: { xs: "2rem 1.25rem", sm: "2.5rem" },
          margin: { xs: "3rem auto 0", sm: "5rem auto 0" },
          justifySelf: "center",
        }}
      >
        <Typography
          component="h2"
          textAlign="center"
          fontSize="1.5rem"
          fontWeight={650}
        >
          Enter your details to create an account
        </Typography>
        <Typography component="p" textAlign="center">
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "#477eaf", display: "inline", fontWeight: 600 }}
          >
            Login
          </Link>
        </Typography>
        <Box>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
          >
            <Box sx={{ display: "flex", gap: 5 }}>
              <form.Field
                name="firstName"
                children={({ state, handleChange }) => (
                  <Input
                    value={state.value}
                    required
                    label="First name"
                    onChange={(e) => handleChange(e.target.value)}
                    error={!state?.meta?.isValid}
                    errorText={state?.meta?.errors.join(", ")}
                  />
                )}
                validators={{
                  onSubmit: ({ value }) =>
                    value === "" ? "First name is mandatory" : undefined,
                }}
              />
              <form.Field
                name="lastName"
                children={({ state, handleChange }) => (
                  <Input
                    value={state.value}
                    required
                    label="Last name"
                    onChange={(e) => handleChange(e.target.value)}
                    error={!state?.meta?.isValid}
                    errorText={state?.meta?.errors.join(", ")}
                  />
                )}
                validators={{
                  onSubmit: ({ value }) =>
                    value === "" ? "Last name is mandatory" : undefined,
                }}
              />
            </Box>
            <form.Field
              name="email"
              children={({ state, handleChange }) => (
                <Input
                  value={state.value}
                  required
                  label="Email address"
                  onChange={(e) => handleChange(e.target.value)}
                  error={!state?.meta?.isValid}
                  errorText={state?.meta?.errors.join(", ")}
                />
              )}
              validators={{
                onSubmit: ({ value }) => {
                  if (value === "") {
                    return "Email address is mandatory";
                  }
                  if (!isValidEmail(value)) {
                    return "Please enter a valid email address";
                  }
                  return undefined;
                },
              }}
            />
            <form.Field
              name="password"
              children={({ state, handleChange }) => (
                <Input
                  value={state.value}
                  required
                  label="Password"
                  onChange={(e) => handleChange(e.target.value)}
                  error={!state?.meta?.isValid}
                  errorText={state?.meta?.errors.join(", ")}
                />
              )}
              validators={{
                onSubmit: ({ value }) => {
                  if (value === "") {
                    return "Password is mandatory";
                  }
                  if (!isStrongPassword(value)) {
                    return "Please enter a strong password";
                  }
                  return undefined;
                },
              }}
            />
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <>
                  <FormActions<ISignupState>
                    submitBtnLabel="Signup"
                    showCancel={false}
                    disabled={!canSubmit}
                    loading={isSubmitting}
                  />
                </>
              )}
            />
          </form>
        </Box>
      </Paper>
    </Box>
  );
};
