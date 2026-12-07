import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useForm } from "@tanstack/react-form";
import { Input } from "../common/input";
import { CustomSelect } from "../common/select";
import { FormActions } from "../common/formActions";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { createSavings, updateSaving } from "../../services/savingService";
import { useNavigate } from "react-router-dom";
import { FormData, FormState } from "../../hooks/useForm";
import { ISaving, SavingData } from "../../utils/types";
import { useGetSavingById } from "../../hooks/saving/useGetSavingById";
import { useParams } from "react-router-dom";
import { savingsOptions } from "../../utils/util";
import { CustomInput } from "../common/inputNew";

type CreateSavingProps = { action: "CREATE" | "UPDATE" };

type SavingsFormProps = {
  initialState: SavingData;
  action: CreateSavingProps["action"];
  savingId?: string;
  mutationFn: (
    payload: { saving: SavingData } | { saving: SavingData; savingId: string },
  ) => Promise<ISaving>;
};

export const CreateOrUpdateSaving = ({ action }: CreateSavingProps) => {
  return action === "CREATE" ? <CreateSaving /> : <UpdateSaving />;
};

const CreateSaving = () => {
  const initialState = {
    category: "",
    amount: "",
    date: "",
    description: "",
  };

  return (
    <SavingForm
      initialState={initialState}
      action="CREATE"
      mutationFn={createSavings}
      // onFormConfirm={createSavingHandler}
    />
  );
};

const UpdateSaving = () => {
  const { savingId } = useParams();
  const { data, isLoading } = useGetSavingById(savingId ? savingId : "");
  console.log(data);
  const initialState = {
    category: data?.category || "",
    amount: String(data?.amount) || "",
    description: data?.description || "",
    date: data?.date ? new Date(data.date).toISOString().split("T")[0] : "",
  };

  if (isLoading) {
    return <p>Loading.....</p>;
  }
  if (!data) {
    return <p>{`No income with id ${savingId} available`}</p>;
  }

  return (
    <SavingForm
      initialState={initialState}
      action="UPDATE"
      mutationFn={updateSaving}
      savingId={savingId}
    />
  );
};

const SavingForm = ({
  initialState,
  action,
  mutationFn,
  savingId,
}: SavingsFormProps) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings"] });

      navigate("/savings");
    },
  });

  const form = useForm({
    defaultValues: initialState,
    onSubmit: (formData) => {
      const saving = formData.value;
      if (saving) {
        const payload = {
          saving,
          ...(action === "UPDATE" && { savingId }),
        };
        mutation.mutate(payload);
      }
    },
  });
  const navigate = useNavigate();

  const cancelHandler = () => navigate("/savings");

  return (
    <Paper sx={{ p: { xs: 2, sm: 3.5 }, width: "100%", maxWidth: 1040, mx: "auto", borderRadius: 3 }}>
      <Typography variant="h4" component="h1">
        {action === "CREATE" ? "Add new Saving" : "Update Saving"}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        Please provide the details about the saving
      </Typography>
      <Box>
        <form
          className="finance-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <form.Field
            name="amount"
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                label="Amount"
                type="number"
                required
                onChange={(e) => handleChange(e.target.value)}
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
            name="category"
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Investment type"
                options={savingsOptions}
                error={!state?.meta.isValid}
                required
                errorText={state?.meta.errors.join("")}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Investment type is mandatory" : undefined,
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
                label="Saving Date"
                onChange={(e) => handleChange(e.target.value)}
                error={!state?.meta?.isValid}
                errorText={state?.meta?.errors.join(", ")}
              />
            )}
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Saving Date is mandatory" : undefined,
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <FormActions<SavingData>
                  submitBtnLabel="Create Saving"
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
