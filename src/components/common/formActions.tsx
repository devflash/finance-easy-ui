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
  ({ theme, isPrimary }) => ({
    flex: "1",
    border: "1px solid black",
    maxWidth: "200px",
    ...(isPrimary && {
      backgroundColor: theme.palette.primary.main,
      color: isPrimary && theme.palette.primary.contrastText,
    }),
    [theme.breakpoints.down("md")]: {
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
        justifyContent: "space-between",
        width: "100%",
        maxWidth: "450px",
        margin: "0 auto",
        [theme.breakpoints.down("md")]: {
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
      >
        {submitBtnLabel}
      </CustomButton>
    </Box>
  );
};
