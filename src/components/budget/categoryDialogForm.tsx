import { useMemo } from "react";
import Box from "@mui/material/Box";
import { CustomSelect } from "../common/select";
import { CustomInput } from "../common/inputNew";
import { FormDialog } from "../common/formDialog";
import { useGlobalState } from "../../hooks/useGlobalState";
import { categories } from "../../utils/util";
import { BudgetItem } from "./createBudget";

type BudgetCategoryForm = {
  category: string;
  budget: string;
  type: string;
};

type CategoryDialogProp = {
  editable: number;
  selectedCategories: BudgetItem[];
  addCategory: (allocation: BudgetItem) => void;
  updateCategory: (allocation: BudgetItem) => void;
};

export const CategoryDialogForm = ({
  editable,
  selectedCategories,
  addCategory,
  updateCategory,
}: CategoryDialogProp) => {
  const { setOpenDialogKey } = useGlobalState();
  console.log(editable);
  const initialValues: BudgetCategoryForm = useMemo(() => {
    if (editable !== -1) {
      const item = selectedCategories.find((_, index) => index === editable);
      return {
        category: item?.category || "",
        budget: item?.budget.toString() || "",
        type: item?.type || "SAVING",
      };
    }
    return {
      category: "",
      budget: "0",
      type: "SAVING",
    };
  }, [editable, selectedCategories]);

  const handleAllocation = (formData: { value: BudgetCategoryForm }) => {
    const data = {
      category: formData.value.category,
      budget: Number(formData.value.budget),
      type: formData.value.type as BudgetItem["type"],
    };
    editable !== -1 ? updateCategory(data) : addCategory(data);
    setOpenDialogKey("");
  };

  const filteredOptions = useMemo(() => {
    if (editable === -1) {
      return categories.filter(
        (o) =>
          selectedCategories.findIndex(
            (s, index) => s.category === o.value && index !== editable,
          ) === -1,
      );
    }
    return categories;
  }, [editable, selectedCategories]);
  console.log(initialValues);
  return (
    <FormDialog<BudgetCategoryForm>
      dialogTitle="Category"
      dialogKey="CATEGORY_FORM"
      dialogBtnLabel="Allocate"
      initialValues={initialValues}
      maxWidth="lg"
      formId="category-form"
      onSubmit={handleAllocation}
      renderForm={(form) => (
        <Box>
          <form.Field
            name="category"
            children={({ state, handleChange }) => {
              console.log(state.value);
              return (
                <CustomSelect
                  value={state.value}
                  disabled={filteredOptions.length === 0}
                  label="Category"
                  options={filteredOptions}
                  onChange={(e) => handleChange(e.target.value)}
                  required
                  error={!state.meta.isValid}
                  errorText={state.meta.errors.join("")}
                />
              );
            }}
            validators={{
              onSubmit: ({ value }) =>
                !value ? "Category is required" : undefined,
            }}
          />

          <form.Field
            name="budget"
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                name="budget"
                type="number"
                label="Amount"
                onChange={(e) => handleChange(e.target.value)}
                required
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                !value ? "Budget amount is required" : undefined,
            }}
          />

          <form.Field
            name="type"
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Type"
                options={[
                  {
                    label: "Need",
                    value: "NEED",
                  },
                  {
                    label: "Want",
                    value: "WANT",
                  },
                  {
                    label: "Saving",
                    value: "SAVING",
                  },
                ]}
                onChange={(e) => handleChange(e.target.value)}
                required
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                !value ? "Type is required" : undefined,
            }}
          />
        </Box>
      )}
    ></FormDialog>
  );
};
