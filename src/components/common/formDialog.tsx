import {
  type FormAsyncValidateOrFn,
  type FormValidateOrFn,
  type ReactFormExtendedApi,
  useForm,
} from "@tanstack/react-form";
import { Dialog, IDialogProps } from "./dialog";
import { FormActions } from "./formActions";
import { useEffect } from "react";

type SyncValidator<T> = FormValidateOrFn<NonNullable<T>> | undefined;
type AsyncValidator<T> = FormAsyncValidateOrFn<NonNullable<T>> | undefined;

type DialogForm<T> = ReactFormExtendedApi<
  NonNullable<T>,
  SyncValidator<T>,
  SyncValidator<T>,
  AsyncValidator<T>,
  SyncValidator<T>,
  AsyncValidator<T>,
  SyncValidator<T>,
  AsyncValidator<T>,
  SyncValidator<T>,
  AsyncValidator<T>,
  AsyncValidator<T>,
  unknown
>;

export type FormDialogProps<T> = {
  initialValues?: T | null;
  formId: string;
  renderForm: (form: DialogForm<T>) => JSX.Element;
  onSubmit: (formData: { value: NonNullable<T> }) => void | Promise<void>;
} & Omit<IDialogProps, "children" | "onSubmit">;

export const FormDialog = <T,>(props: FormDialogProps<T>) => {
  const { initialValues, onSubmit, renderForm, formId, ...rest } = props;

  const form = useForm({
    defaultValues: initialValues ?? undefined,
    onSubmit,
  });

  useEffect(() => {
    form.reset(initialValues ?? undefined);
  }, [form, initialValues]);

  useEffect(() => {
    return () => form.reset();
  }, [form]);

  return (
    <form
      id={formId}
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <Dialog
        {...rest}
        dilogBtnRenderer={
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <FormActions
                submitBtnLabel="Add"
                showCancel={false}
                disabled={!canSubmit}
                loading={isSubmitting}
                formId={formId}
              />
            )}
          />
        }
      >
        {renderForm(form)}
      </Dialog>
      ;
    </form>
  );
};
