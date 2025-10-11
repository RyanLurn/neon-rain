import { createFormHookContexts } from "@tanstack/react-form";

const {
  useFieldContext: useAuthFieldContext,
  useFormContext: useAuthFormContext,
  fieldContext: authFieldContext,
  formContext: authFormContext,
} = createFormHookContexts();

export {
  useAuthFieldContext,
  useAuthFormContext,
  authFieldContext,
  authFormContext,
};
