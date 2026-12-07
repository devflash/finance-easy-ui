import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { FormActions } from "../common/formActions";
import { isValidEmail } from "../../utils/util";
import { useForm } from "@tanstack/react-form";
import { CustomInput } from "../common/inputNew";

type IPersonalInfo = {
  firstName: string;
  lastName: string;
  email: string;
};

const initialState: IPersonalInfo = {
  firstName: "",
  lastName: "",
  email: "",
};

export const PersonalInfo = () => {
  const form = useForm({
    defaultValues: initialState,
    onSubmit: (formData) => {
      const personalInfo = formData.value;
      if (personalInfo) {
        alert(JSON.stringify(personalInfo));
      }
    },
  });

  return (
    <Box>
      <Typography component="h5" variant="h5">
        Profile
      </Typography>
      <form
        className="finance-form"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <form.Field
          name="firstName"
          validators={{
            onSubmit: ({ value }) =>
              value === "" ? "First name is mandatory" : "",
          }}
          children={({ state, handleChange }) => (
            <CustomInput
              value={state.value}
              label="First Name"
              onChange={(e) => handleChange(e.target.value)}
              error={!state.meta.isValid}
              errorText={state.meta.errors.join("")}
            />
          )}
        />
        <form.Field
          name="lastName"
          validators={{
            onSubmit: ({ value }) =>
              value === "" ? "Last Name is mandatory" : "",
          }}
          children={({ state, handleChange }) => (
            <CustomInput
              value={state.value}
              label="Last Name"
              onChange={(e) => handleChange(e.target.value)}
              error={!state.meta.isValid}
              errorText={state.meta.errors.join("")}
            />
          )}
        />
        <form.Field
          name="email"
          validators={{
            onSubmit: ({ value }) => {
              if (!value) {
                return "Last Name is mandatory";
              }
              if (!isValidEmail(value)) {
                return "Please enter a valid Email";
              }
              return undefined;
            },
          }}
          children={({ state, handleChange }) => (
            <CustomInput
              value={state.value}
              label="Email"
              onChange={(e) => handleChange(e.target.value)}
              error={!state.meta.isValid}
              errorText={state.meta.errors.join("")}
            />
          )}
        />
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <>
              <FormActions
                submitBtnLabel="Update"
                disabled={!canSubmit}
                loading={isSubmitting}
                showCancel={false}
              />
            </>
          )}
        />
      </form>
    </Box>
  );
};
