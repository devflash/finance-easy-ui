import { FormDialog } from "../common/formDialog";
import Box from "@mui/material/Box";
import { Input } from "../common/input";
import { CustomSelect } from "../common/select";
import { useSearchParams } from "react-router-dom";
import { useGlobalState } from "../../hooks/useGlobalState";
import { DialogKeys } from "../../utils/constants";

type IIncomeFilter = {
  source: string;
  category: string;
  startDate: string;
  endDate: string;
};
const initialState: IIncomeFilter = {
  source: "",
  category: "",
  endDate: "",
  startDate: "",
};

export const IncomeFilter = () => {
  const { setOpenDialogKey } = useGlobalState();
  const [, setSearchParams] = useSearchParams();

  const filterHandler = (data: IIncomeFilter) => {
    const query: Partial<IIncomeFilter> = {};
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
      dialogKey={DialogKeys.INCOME_FILTER}
      initialValues={initialState}
      formId={DialogKeys.INCOME_FILTER}
      onSubmit={({ value }) => filterHandler(value)}
      renderForm={(form) => {
        return (
          <Box>
            <form.Field
              name="source"
              children={({ state, handleChange }) => (
                <Input
                  value={state.value}
                  name="source"
                  label="Income source"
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
                  options={[{ label: "Salary", value: "salary" }]}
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
