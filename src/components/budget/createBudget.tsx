import { useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomInput } from "../common/inputNew";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { CategoryDialogForm } from "./categoryDialogForm";
import { useGlobalState } from "../../hooks/useGlobalState";
import { createBudget } from "../../services/budgetService";
import {
  BudgetData,
  BudgetFormState,
  BudgetAllocation,
} from "../../utils/types";
import { FormActions } from "../common/formActions";
import { useNavigate } from "react-router-dom";

export type BudgetItem = BudgetAllocation;

const initialData: BudgetFormState = {
  startDate: "",
  endDate: "",
  budget: [],
};

export const CreateBudget = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createBudget,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budgets"] });

      navigate("/budgets");
    },
  });

  const form = useForm({
    defaultValues: initialData,
    onSubmit: async (formData) => {
      const values = formData.value;
      const budget: BudgetData = {
        ...values,
        startDate: new Date(values.startDate),
        endDate: new Date(values.endDate),
      };

      mutation.mutate(budget);
    },
  });
  const [editable, setEditable] = useState<number>(-1);
  const { setOpenDialogKey } = useGlobalState();

  const addCategory = (allocation: BudgetItem) => {
    const index = form.getFieldValue("budget").length;
    form.insertFieldValue("budget", index, allocation);
  };

  const updateCategory = (allocation: BudgetItem) => {
    form.replaceFieldValue("budget", editable, allocation);
    setEditable(-1);
  };

  const handleDelete = () => {
    form.removeFieldValue("budget", editable);
  };

  const handleEdit = (categoryIndex: number) => {
    setEditable(categoryIndex);
    setOpenDialogKey("CATEGORY_FORM");
  };

  const cancelHandler = () => navigate("/budgets");

  return (
    <Paper sx={{ p: { xs: 2, sm: 3.5 }, width: "100%", maxWidth: 1040, mx: "auto", borderRadius: 3 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 0.5 }}>Create budget</Typography>
      <Typography variant="body2" color="text.secondary">Set a date range and allocate amounts by category.</Typography>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <Box>
          <Box
            maxWidth="700px"
            width="100%"
            margin="0 auto"
            display="flex"
            gap="1.5rem"
            sx={{ "& > .MuiFormControl-root": { flex: 1, minWidth: 0, margin: 0 } }}
          >
            <form.Field
              name="startDate"
              children={({ state, handleChange }) => (
                <CustomInput
                  value={state.value}
                  required
                  label="Start Date"
                  type="date"
                  onChange={(e) => handleChange(e.target.value)}
                  error={!state.meta.isValid}
                  errorText={state?.meta?.errors.join(", ")}
                />
              )}
              validators={{
                onSubmit: ({ value }) =>
                  value === "" ? "Start Date is mandatory" : undefined,
              }}
            />
            <form.Field
              name="endDate"
              children={({ state, handleChange }) => (
                <CustomInput
                  value={state.value}
                  required
                  label="End Date"
                  type="date"
                  onChange={(e) => handleChange(e.target.value)}
                  error={!state.meta.isValid}
                  errorText={state?.meta?.errors.join(", ")}
                />
              )}
              validators={{
                onSubmit: ({ value }) =>
                  value === "" ? "End Date is mandatory" : undefined,
              }}
            />
          </Box>
          <Box>
            <Box display="flex" justifyContent="space-between">
              <Typography>Allocate Budget</Typography>
              <Button
                variant="outlined"
                onClick={() => {
                  setEditable(-1);
                  setOpenDialogKey("CATEGORY_FORM");
                }}
              >
                Add
              </Button>
            </Box>

            <Box
              display="flex"
              width="100%"
              justifyContent="flex-start"
              border="1px solid #e5edf5"
              borderRadius="14px"
              padding="1rem"
              margin="1rem auto"
              gap="1rem"
              flexWrap="wrap"
            >
              <form.Field name="budget" mode="array">
                {(field) => {
                  console.log(field.state.value);
                  if (field.state.value.length === 0) {
                    return (
                      <Typography>
                        No Categories are selected for the budget allocation
                      </Typography>
                    );
                  }
                  return field.state.value.map(
                    ({ category, budget, type }, index) => (
                      <Box
                        key={category}
                        boxShadow="rgba(0,0,0,0.2) 0px 1px 4px"
              bgcolor="#f3f7fb"
              border="1px solid #e5edf5"
                        padding="1rem"
                        borderRadius="10px"
                        flex="1 1 25%"
                        display="flex"
                        gap="1rem"
                        maxWidth="500px"
                      >
                        <Box
                          height="50px"
                          width="50px"
                          border="1px solid #c8d8e8"
                          color="#5c91c4"
                          borderRadius="100%"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          alignSelf="center"
                        >
                          <HomeOutlinedIcon />
                        </Box>
                        <Box flexGrow="1">
                          <Box display="flex" justifyContent="space-between">
                            <Box>
                              <Typography component="p">{category}</Typography>
                              <Typography component="p">{budget}</Typography>
                            </Box>
                            <Chip
                              label={type}
                              color="primary"
                              variant="filled"
                            />
                          </Box>
                          <Box
                            display="flex"
                            gap="0.5rem"
                            justifyContent="flex-end"
                          >
                            <Button
                              sx={{ minWidth: "auto", padding: 0 }}
                              onClick={() => handleEdit(index)}
                            >
                              <EditIcon fontSize="small" />
                            </Button>
                            <Button
                              sx={{ minWidth: "auto", padding: 0 }}
                              onClick={() => handleDelete()}
                            >
                              <DeleteIcon fontSize="small" />
                            </Button>
                          </Box>
                        </Box>
                      </Box>
                    ),
                  );
                }}
              </form.Field>
            </Box>
          </Box>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <FormActions<BudgetFormState>
                  submitBtnLabel="Create Budget"
                  cancelBtnClick={cancelHandler}
                  disabled={!canSubmit}
                  loading={isSubmitting}
                />
              </>
            )}
          />
        </Box>
      </form>
      <form.Subscribe selector={(state) => state.values.budget}>
        {(budget) => (
          <CategoryDialogForm
            editable={editable}
            selectedCategories={budget}
            addCategory={addCategory}
            updateCategory={updateCategory}
          />
        )}
      </form.Subscribe>
    </Paper>
  );
};
