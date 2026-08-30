import { IBankAccountsData } from "../../../utils/types";
import { CustomSelect } from "../../common/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addBank } from "../../../services/userServices";
import { Box } from "@mui/material";
import { useGlobalState } from "../../../hooks/useGlobalState";
import { FormDialog } from "../../common/formDialog";
import { CustomInput } from "../../common/inputNew";

const initialState: IBankAccountsData = {
  accountNumber: "",
  bankName: "",
  branch: "",
  type: "",
};

export const BankForm = () => {
  const { setOpenDialogKey } = useGlobalState();
  const queryClient = useQueryClient();

  const mutatation = useMutation({
    mutationFn: addBank,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banks"] });
      setOpenDialogKey("");
    },
  });

  const onSubmit = (formData: { value: IBankAccountsData }) => {
    const bank = formData.value;
    if (bank) {
      mutatation.mutate(bank);
    }
  };

  return (
    <FormDialog<IBankAccountsData>
      formId="bank-form"
      dialogKey="BANK_ACCOUNT_DIALOG"
      dialogTitle="Add bank account"
      dialogBtnLabel="Add"
      initialValues={initialState}
      onSubmit={onSubmit}
      renderForm={(form) => (
        <Box>
          <form.Field
            name="accountNumber"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Account number is mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomInput
                type="number"
                value={state.value}
                label="Account number"
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
          <form.Field
            name="bankName"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Bank name is Mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Bank Name"
                options={[
                  { label: "IDBI Bank", value: "idbi" },
                  { label: "HDFC Bank", value: "hdfc" },
                  { label: "Bank Of India", value: "boi" },
                  { label: "ICICI Bank", value: "icici" },
                ]}
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
          <form.Field
            name="branch"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Branch name is Mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                label="Branch name"
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
          <form.Field
            name="type"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Account type is Mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Account type"
                options={[
                  { label: "Saving", value: "saving" },
                  { label: "Current", value: "current" },
                ]}
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
        </Box>
      )}
    ></FormDialog>
  );
};
