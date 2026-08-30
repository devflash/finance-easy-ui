import { ICardData } from "../../../utils/types";
import { Box } from "@mui/material";
import { CustomSelect } from "../../common/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCard } from "../../../services/userServices";
import { FormDialog } from "../../common/formDialog";
import { useGlobalState } from "../../../hooks/useGlobalState";
import { CustomInput } from "../../common/inputNew";
const initialState: ICardData = {
  cardNumber: "",
  expirationDate: "",
  name: "",
  type: "",
};

export const CardForm = () => {
  const { setOpenDialogKey } = useGlobalState();
  const queryClient = useQueryClient();
  const mutatation = useMutation({
    mutationFn: addCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
      setOpenDialogKey("");
    },
  });

  const onSubmit = async (formData: { value: ICardData }) => {
    const card = formData.value;
    if (card) {
      mutatation.mutate(card);
    }
  };

  return (
    <FormDialog<ICardData>
      formId="card-form"
      dialogKey="CREDIT_CARD_DIALOG"
      dialogTitle="Add Credit/Debit Card"
      dialogBtnLabel="Add"
      initialValues={initialState}
      onSubmit={onSubmit}
      renderForm={(form) => (
        <Box>
          <form.Field
            name="cardNumber"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Card number is mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomInput
                type="number"
                value={state.value}
                label="Card number"
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
          <form.Field
            name="expirationDate"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Expiry date is mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomInput
                type="date"
                value={state.value}
                label="Expiry date"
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
                value === "" ? "Card type is mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomSelect
                value={state.value}
                label="Card type"
                options={[
                  { label: "Credit Card", value: "cc" },
                  { label: "Debit Card", value: "dc" },
                ]}
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
          <form.Field
            name="name"
            validators={{
              onSubmit: ({ value }) =>
                value === "" ? "Name on the card is mandatory" : "",
            }}
            children={({ state, handleChange }) => (
              <CustomInput
                value={state.value}
                name="name"
                label="Name on the card"
                onChange={(e) => handleChange(e.target.value)}
                error={!state.meta.isValid}
                errorText={state.meta.errors.join("")}
              />
            )}
          />
        </Box>
      )}
    />
  );
};
