import { FormDialog } from "../common/formDialog";
import { FormData, FormState } from "../../hooks/useForm";
import { CustomSelect } from "../common/select";
import Box from "@mui/material/Box";
import { Input } from "../common/input";
import { useSearchParams } from "react-router-dom";
import { useGlobalState } from "../../hooks/useGlobalState";
import { DialogKeys } from "../../utils/constants";
import { useForm } from "@tanstack/react-form";

type ISavingFilter = {
  investmentType: string;
  startDate: string;
  endDate: string;
};
const initialState: ISavingFilter = {
  investmentType: "",
  endDate: "",
  startDate: "",
};

export const SavingFilter = () => {
  const { setOpenDialogKey } = useGlobalState();

  const [, setSearchParams] = useSearchParams();

  const filterHandler = (data: ISavingFilter) => {
    const query: Partial<ISavingFilter> = {};
    if (data) {
      for (const entry of Object.entries(data)) {
        const key = entry[0] as keyof typeof data;
        const value = entry[1];
        if (data[key]) {
          query[key] = value;
        }
      }
    }
    setSearchParams(query);
    setOpenDialogKey("");
  };

  return (
    <FormDialog
      dialogTitle="Filter savings"
      dialogBtnLabel="Filter"
      dialogKey={DialogKeys.SAVINGS_FILTER}
      initialValues={initialState}
      formId={DialogKeys.SAVINGS_FILTER}
      onSubmit={({ value }) => filterHandler(value)}
      renderForm={(form) => {
        return (
          <Box>
            <form.Field
              name="investmentType"
              children={({ state, handleChange }) => (
                <CustomSelect
                  name="investmentType"
                  value={state.value}
                  label="Investment type"
                  options={[
                    { label: "Mutual Fund", value: "mf" },
                    { label: "Fixed Deposit", value: "fd" },
                  ]}
                  onChange={(e) => handleChange(e.target.value)}
                />
              )}
            />
            <Box sx={{ display: "flex", gap: 5 }}>
              <form.Field
                name="startDate"
                children={({ state, handleChange }) => (
                  <Input
                    name="startDate"
                    value={state.value}
                    label="Start Date"
                    type="date"
                    onChange={(e) => handleChange(e.target.value)}
                  />
                )}
              />
              <form.Field
                name="endDate"
                children={({ state, handleChange }) => (
                  <Input
                    name="endDate"
                    value={state.value}
                    label="End Date"
                    type="date"
                    onChange={(e) => handleChange(e.target.value)}
                  />
                )}
              />
            </Box>
          </Box>
        );
      }}
    />
  );
};
