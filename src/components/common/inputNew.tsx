import { alpha, styled } from "@mui/material/styles";
import Input, { InputProps } from "@mui/material/Input";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";

export type CustomInputProps = InputProps & {
  label: string;
  errorText?: string;
};
const BootstrapInput = styled(Input)(({ theme, error }) => ({
  "& .MuiInputBase-input": {
    borderRadius: 12,
    position: "relative",
    backgroundColor: "#fff",
    border: "1px solid",
    borderColor: error ? theme.palette.error.main : "#d4dfeb",
    color: theme.palette.text.primary,
    fontSize: "0.95rem",
    width: "100%",
    padding: "11px 14px",
    transition: theme.transitions.create([
      "border-color",
      "background-color",
      "box-shadow",
    ]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    "&:focus": {
      boxShadow: `${alpha(theme.palette.primary.main, 0.14)} 0 0 0 3px`,
      borderColor: error
        ? theme.palette.error.dark
        : theme.palette.primary.main,
    },
    ...theme.applyStyles("dark", {
      backgroundColor: "#1A2027",
      borderColor: "#2D3843",
    }),
  },
}));

export const CustomInput = (props: CustomInputProps) => {
  const { label, required, error, errorText, id, ...rest } = props;
  return (
    <FormControl margin="dense" error={error} variant="standard" fullWidth>
      <InputLabel
        shrink
        htmlFor={id}
        sx={(theme) => ({
          position: "static",
          transform: "none",
          display: "block",
          marginBottom: 0.75,
          fontSize: "0.88rem",
          lineHeight: 1.35,
          fontWeight: 650,
          color: theme.palette.text.primary,
          "&.Mui-focused": { color: theme.palette.text.primary },
        })}
        required={required}
      >
        {label}
      </InputLabel>
      <BootstrapInput error={error} disableUnderline {...rest} />
      {errorText ? (
        <FormHelperText
          sx={{
            fontSize: "0.78rem",
            pl: "0.25rem",
            mt: 0.75,
            color: (theme) => theme.palette.error.main,
          }}
        >
          {errorText}
        </FormHelperText>
      ) : null}
    </FormControl>
  );
};
