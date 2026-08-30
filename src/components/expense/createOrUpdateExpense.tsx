import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Input } from "../common/input";
import { CustomSelect } from "../common/select";
import { FormActions } from "../common/formActions";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { createExpenses, updateExpenses } from "../../services/expenseService";
import { useNavigate } from "react-router-dom";
import { FormData, FormState } from "../../hooks/useForm";
import { IExpense, ExpenseData, IPaymentMethods } from "../../utils/types";
import { Form, IFormContext } from "../common/form";
import { useGetExpenseById } from "../../hooks/expense/useGetExpenseById";
import { useParams } from "react-router-dom";
import { useGetPaymentMethods } from "../../hooks/profile/useGetPaymentMethods";
import { categories } from "../../utils/util";
import { useForm } from "@tanstack/react-form";

type CreateExpenseProps = { action: "CREATE" | "UPDATE" };

type ExpenseFormProps = {
  initialState: FormState<ExpenseData>;
  action: CreateExpenseProps["action"];
  mutationFn: (
    payload:
      | { expense: ExpenseData }
      | { expense: ExpenseData; expenseId: string },
  ) => Promise<IExpense>;
  expenseId?: string;
};

export const CreateOrUpdateExpense = ({ action }: CreateExpenseProps) => {
  return action === "CREATE" ? <CreateExpense /> : <UpdateExpense />;
};

const CreateExpense = () => {
  const initialState = {
    data: {
      category: "",
      moneyPaidTo: "",
      paymentMethod: "",
      amount: "",
      date: "",
      description: "",
      paymentMethodId: "",
    },
    errors: {},
  };

  return (
    <ExpenseForm
      initialState={initialState}
      action="CREATE"
      mutationFn={createExpenses}
    />
  );
};

const UpdateExpense = () => {
  const { expenseId } = useParams();
  const { data, isLoading } = useGetExpenseById(expenseId ? expenseId : "");

  const initialState = {
    data: {
      moneyPaidTo: data?.moneyPaidTo || "",
      amount: String(data?.amount) || "",
      category: data?.category || "",
      paymentMethod: data?.paymentMethod || "",
      paymentMethodId: data?.paymentMethodId || "",
      description: data?.description || "",
      date: data?.date ? new Date(data.date).toISOString().split("T")[0] : "",
    },
    errors: {},
  };

  if (isLoading) {
    return <p>Loading.....</p>;
  }
  if (!data) {
    return <p>{`No expense with id ${expenseId} available`}</p>;
  }

  return (
    <ExpenseForm
      initialState={initialState}
      action="UPDATE"
      mutationFn={updateExpenses}
      expenseId={expenseId}
    />
  );
};

const ExpenseForm = ({
  initialState,
  action,
  mutationFn,
  expenseId,
}: ExpenseFormProps) => {
  const mutation = useMutation({
    mutationFn: mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });

      navigate("/expenses");
    },
  });
  const form = useForm({
    defaultValues: initialState.data,
    onSubmit: async (formData) => {
      const expense = formData.value;
      if (expense) {
        const payload = {
          expense,
          ...(action === "UPDATE" && { expenseId }),
        };
        mutation.mutate(payload);
      }
    },
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: paymentMethods } = useGetPaymentMethods();

  const cancelHandler = () => navigate("/expenses");

  return (
    <Paper sx={{ padding: "20px", borderRadius: "10px" }}>
      <Typography variant="h1" sx={{ fontSize: "2rem" }}>
        {action === "CREATE" ? "Add new Expense" : "Update Expense"}
      </Typography>
      <Typography variant="subtitle2" sx={{ color: "#A29E9E" }}>
        Please provide the details about the expense
      </Typography>
      <Box>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <form.Field
            name="moneyPaidTo"
            children={({ state, handleChange }) => (
              <Input
                value={state.value}
                required
                label="Recipient Name"
                subLabelText="Please enter the Recipient's name"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Recipient name is mandatory" : undefined,
            }}
          />
          <form.Field
            name="amount"
            children={({ state, handleChange }) => (
              <Input
                value={state.value}
                required
                label="Amount"
                subLabelText="Please enter the amout sent"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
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
            name="paymentMethod"
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Payment Method"
                options={[
                  { label: "Cash", value: "cash" },
                  { label: "Bank account", value: "bank" },
                  { label: "Card", value: "card" },
                ]}
                required
                error={!state?.meta.isValid}
                errorText={state?.meta.errors.join("")}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Payment method type is mandatory" : undefined,
            }}
          />
          <form.Field
            name="paymentMethodId"
            children={({ state, handleChange }) => {
              const methods = paymentMethods?.filter(
                (method) => method.methodType === state.value,
              );
              const options = methods?.map((method) => {
                if (method.methodType === "bank") {
                  return {
                    label: method.bankName,
                    value: method._id,
                  };
                }
                return {
                  label: method.cardNumber,
                  value: method._id,
                };
              });
              return state?.value && ["bank", "card"].includes(state.value) ? (
                <CustomSelect
                  value={state.value}
                  label={state.value === "card" ? "Select Card" : "Select Bank"}
                  options={options || []}
                  required
                  error={!state?.meta.isValid}
                  errorText={state?.meta.errors.join("")}
                  onChange={(e) => handleChange(e.target.value)}
                />
              ) : null;
            }}
            validators={{
              onSubmit: ({ value }) =>
                value && ["bank", "card"].includes(value) && value === ""
                  ? "Payment method is required"
                  : "",
            }}
          />
          <form.Field
            name="category"
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Category"
                options={categories}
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
              <Input
                value={state.value}
                required
                label="Description"
                subLabelText="Please enter the short description about the expense"
                multiline
                rows={4}
                maxRows={4}
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Recipient name is mandatory" : undefined,
            }}
          />
          <form.Field
            name="date"
            children={({ state, handleChange }) => (
              <Input
                value={state.value}
                required
                label="Expense Date"
                subLabelText="Please select the date when the expense is made"
                type="date"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Expense date is mandatory" : undefined,
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <FormActions<ExpenseData>
                  submitBtnLabel="Create Expense"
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
