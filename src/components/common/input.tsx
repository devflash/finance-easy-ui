import FormControl from "@mui/material/FormControl";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import InputAdornment from "@mui/material/InputAdornment";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

export type InputProps = TextFieldProps & {
  subLabelText?: string;
  label?: string;
  errorText?: string;
};

const FormRow = styled(FormControl)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  margin: "12px 0 16px",
  alignItems: "center",
  maxWidth: "760px",
  flexWrap: "wrap",
  gap: 16,
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    maxWidth: "100%",
  },
}));

const InputWrapper = styled(Box)(({ theme }) => ({
  flex: "1 1 420px",
  width: "100%",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    maxWidth: "100%",
    margin: "0.5rem 0 0",
    flex: "1 1 auto",
  },
}));

const InputField = styled(TextField)(({ theme, error }) => ({
  width: "100%",
  "& .MuiOutlinedInput-root": {
    minHeight: 48,
    borderRadius: "12px",
    backgroundColor: "#fff",
    transition: "box-shadow 160ms ease",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: error ? theme.palette.error.main : "#dce6f0",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: error ? theme.palette.error.main : "#a9c5df",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: error ? theme.palette.error.main : theme.palette.primary.main,
      borderWidth: 1,
    },
    "&.Mui-focused": {
      boxShadow: `0 0 0 3px ${error ? "rgba(198,111,112,.12)" : "rgba(92,145,196,.12)"}`,
    },
  },
  "& .MuiOutlinedInput-root.MuiInputBase-multiline": {
    minHeight: "auto",
    alignItems: "flex-start",
  },
  "& .MuiOutlinedInput-input": {
    padding: "12px 14px",
    color: theme.palette.text.primary,
  },
  "& .MuiOutlinedInput-inputMultiline": {
    padding: 0,
  },
}));

const Label = styled(InputLabel)(({ theme }) => ({
  position: "static",
  transform: "unset",
  transformOrigin: "unset",
  overflow: "unset",
  textWrap: "wrap",
  width: "190px",
  "& > p": {},
  [theme.breakpoints.down("md")]: {
    width: "100%",
    maxWidth: "100%",
  },
}));

export const Input = ({
  id,
  type,
  label,
  value,
  subLabelText,
  children,
  onChange,
  required,
  error,
  errorText,
  ...rest
}: InputProps) => {
  return (
    <FormRow fullWidth>
      {label ? (
        <Label shrink htmlFor={id} sx={{ color: "#40566d" }}>
          <Typography component="p" sx={{ display: "flex", fontSize: "0.9rem", fontWeight: 600, color: "inherit" }}>
            {label}
            {required && <Typography>*</Typography>}
          </Typography>
          {subLabelText && (
            <Typography
              component="p"
              sx={{ color: "#718198", fontSize: "0.78rem" }}
            >
              {subLabelText}
            </Typography>
          )}
        </Label>
      ) : null}

      <InputWrapper>
        <InputField
          id={id}
          value={value}
          type={type}
          variant="outlined"
          error={error}
          slotProps={{
            input: {
              startAdornment:
              type === "number" ? (
                <InputAdornment position="end">
                  <CurrencyRupeeIcon />
                </InputAdornment>
              ) : null,
            },
          }}
          onChange={onChange}
          {...rest}
        >
          {children}
        </InputField>
        {error ? (
          <Typography
            sx={{
              fontSize: "0.8rem",
              pl: "0.5rem",
              color: (theme) => theme.palette.error.main,
            }}
          >
            {errorText}
          </Typography>
        ) : null}
      </InputWrapper>
    </FormRow>
  );
};
