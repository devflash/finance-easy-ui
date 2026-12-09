import Box from "@mui/material/Box";
import Button, { ButtonProps } from "@mui/material/Button";
import { styled } from "@mui/material/styles";

type ButtonProp = {
  isPrimary?: boolean;
};

type FormActionButtonProps<T> = {
  showCancel?: boolean;
  submitBtnLabel?: string;
  cancelBtnLabel?: string;
  cancelBtnClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  formId?: string;
};

const CustomButton = styled(Button)<ButtonProp & ButtonProps>(
  ({ theme, isPrimary, fullWidth }) => ({
    flex: "1",
    border: `1px solid ${isPrimary ? theme.palette.primary.main : "#dce6f0"}`,
    borderRadius: 999,
    textTransform: "none",
    fontWeight: 600,
    minHeight: 46,
    color: isPrimary
      ? theme.palette.primary.contrastText
      : theme.palette.text.secondary,
    maxWidth: fullWidth ? "100%" : "220px",
    ...(isPrimary && {
      backgroundColor: theme.palette.primary.main,
      "&:hover": { backgroundColor: theme.palette.primary.dark },
    }),
    [theme.breakpoints.down("sm")]: {
      maxWidth: "100%",
      width: "100%",
      marginBottom: "1rem",
    },
  }),
);

export const FormActions = <T,>(props: FormActionButtonProps<T>) => {
  const {
    submitBtnLabel,
    cancelBtnClick,
    cancelBtnLabel = "Cancel",
    showCancel = true,
  } = props;

  return (
    <Box
      sx={(theme) => ({
        display: "flex",
        justifyContent: "flex-end",
        gap: 1.5,
        width: "100%",
        maxWidth: "480px",
        margin: "0 auto",
        [theme.breakpoints.down("sm")]: {
          flexDirection: "column",
        },
      })}
    >
      {showCancel && (
        <CustomButton onClick={cancelBtnClick}>{cancelBtnLabel}</CustomButton>
      )}
      <CustomButton
        isPrimary
        type="submit"
        disabled={props.disabled}
        loading={props.loading}
        form={props.formId}
        fullWidth={!showCancel}
      >
        {submitBtnLabel}
      </CustomButton>
    </Box>
  );
};
