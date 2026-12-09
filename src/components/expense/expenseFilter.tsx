import { FormDialog } from "../common/formDialog";
import { useForm, FormData, FormState } from "../../hooks/useForm";
import Box from "@mui/material/Box";
import { Input } from "../common/input";
import { CustomSelect } from "../common/select";
import { useSearchParams } from "react-router-dom";
import { useGlobalState } from "../../hooks/useGlobalState";
import { DialogKeys } from "../../utils/constants";

type IExpenseFilter = {
  recipient: string;
  category: string;
  startDate: string;
  endDate: string;
};
const initialState: IExpenseFilter = {
  recipient: "",
  category: "",
  endDate: "",
  startDate: "",
};

export const ExpenseFilter = () => {
  const { setOpenDialogKey } = useGlobalState();
  const [, setSearchParams] = useSearchParams();

  const filterHandler = (data: IExpenseFilter) => {
    const query: Partial<IExpenseFilter> = {};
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
      dialogKey={DialogKeys.EXPENSE_FILTER}
      initialValues={initialState}
      formId={DialogKeys.EXPENSE_FILTER}
      onSubmit={({ value }) => filterHandler(value)}
      renderForm={(form) => {
        return (
          <Box>
            <form.Field
              name="recipient"
              children={({ state, handleChange }) => (
                <Input
                  value={state.value}
                  name="recipient"
                  label="Recipient name"
                  onChange={(e) => handleChange(e.target.value)}
                />
              )}
            />
            <form.Field
              name="category"
              children={({ state, handleChange }) => (
                <CustomSelect
                  name="category"
                  value={state.value}
                  label="Category"
                  options={[
                    { label: "Hotel", value: "hotel" },
                    { label: "Grocery", value: "grocery" },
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
