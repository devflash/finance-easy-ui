import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { CustomInput } from "../common/inputNew";

import { CustomSelect } from "../common/select";
import { FormActions } from "../common/formActions";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createIncomes, updateIncomes } from "../../services/incomeService";
import { useNavigate } from "react-router-dom";
import { IIncome, IncomeData, IncomeFormState } from "../../utils/types";
import { useGetIncomeById } from "../../hooks/income/useGetIncomeById";
import { useParams } from "react-router-dom";
import { useForm } from "@tanstack/react-form";

type CreateIncomeProps = { action: "CREATE" | "UPDATE" };

type IncomeFormProps = {
  initialState: IncomeFormState;
  action: CreateIncomeProps["action"];
  mutationFn: (
    payload: { income: IncomeData } | { income: IncomeData; incomeId: string },
  ) => Promise<IIncome>;
  incomeId?: string;
};

export const CreateOrUpdateIncome = ({ action }: CreateIncomeProps) => {
  return action === "CREATE" ? <CreateIncome /> : <UpdateIncome />;
};

const CreateIncome = () => {
  const initialState = {
    amount: "",
    category: "",
    depositType: "",
    description: "",
    date: "",
    source: "",
  };

  return (
    <IncomeForm
      initialState={initialState}
      action="CREATE"
      mutationFn={createIncomes}
    />
  );
};

const UpdateIncome = () => {
  const { incomeId } = useParams();
  const { data, isLoading } = useGetIncomeById(incomeId ? incomeId : "");

  const initialState = {
    source: data?.source || "",
    amount: String(data?.amount) || "",
    category: data?.category || "",
    depositType: data?.depositType || "",
    description: data?.description || "",
    date: data?.date ? new Date(data.date).toISOString().split("T")[0] : "",
  };

  if (isLoading) {
    return <p>Loading.....</p>;
  }
  if (!data) {
    return <p>{`No income with id ${incomeId} available`}</p>;
  }

  return (
    <IncomeForm
      initialState={initialState}
      action="UPDATE"
      mutationFn={updateIncomes}
      incomeId={incomeId}
    />
  );
};

const IncomeForm = ({
  initialState,
  action,
  mutationFn,
  incomeId,
}: IncomeFormProps) => {
  const mutation = useMutation({
    mutationFn: mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["incomes"] });
      navigate("/incomes");
    },
  });

  const form = useForm({
    defaultValues: initialState,
    onSubmit: async (formData) => {
      const values = formData.value;
      if (values) {
        const income: IncomeData = {
          ...values,
          amount: Number(values.amount),
          date: new Date(values.date),
        };
        const payload = {
          income,
          ...(action === "UPDATE" && { incomeId }),
        };
        mutation.mutate(payload);
      }
    },
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const cancelHandler = () => navigate("/incomes");

  return (
    <Paper
      sx={{
        p: { xs: 2, sm: 3.5 },
        width: "100%",
        maxWidth: 1040,
        mx: "auto",
        borderRadius: 3,
      }}
    >
      <Typography variant="h4" component="h1">
        {action === "CREATE" ? "Add new Income" : "Update Income"}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Please provide the details about the income
      </Typography>
      <Box>
        <form
          className="finance-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <form.Field
            name="source"
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                required
                label="Income source"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Source is mandatory" : undefined,
            }}
          />
          <form.Field
            name="amount"
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                label="Amount"
                type="number"
                onChange={(e) => handleChange(e.target.value)}
                required
                error={!state?.meta?.isValid}
                errorText={state?.meta.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) => {
                if (value === "") {
                  return "Amount is mandatory";
                }
                if (Number(value) < 0) {
                  return "Amount must be greater than 0";
                }
                return undefined;
              },
            }}
          />
          <form.Field
            name="depositType"
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Deposite Type"
                options={[
                  { label: "Cash", value: "cash" },
                  { label: "Bank account", value: "bankAccount" },
                ]}
                required
                error={!state?.meta.isValid}
                errorText={state?.meta.errors.join("")}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Deposite type is mandatory" : undefined,
            }}
          />
          <form.Field
            name="category"
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Category"
                options={[{ label: "Salary", value: "salary" }]}
                required
                error={!state?.meta.isValid}
                errorText={state?.meta.errors.join("")}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Category is mandatory" : undefined,
            }}
          />
          <form.Field
            name="description"
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                required
                label="Description"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Description is mandatory" : undefined,
            }}
          />
          <form.Field
            name="date"
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                required
                type="date"
                label="Date"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Date is mandatory" : undefined,
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <FormActions<IncomeFormState>
                  submitBtnLabel="Create Income"
                  cancelBtnClick={cancelHandler}
                  disabled={!canSubmit}
                  loading={isSubmitting}
                />
              </>
            )}
          />
        </form>
      </Box>
    </Paper>
  );
};
