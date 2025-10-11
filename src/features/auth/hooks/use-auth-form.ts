import { createFormHook } from "@tanstack/react-form";

import {
  authFieldContext,
  authFormContext,
} from "@/features/auth/hooks/auth-form-context";
import { SubmitButton } from "@/features/auth/components/forms/submit-button";
import { TextField } from "@/features/auth/components/fields/text";

const {
  withFieldGroup: withAuthFieldGroup,
  useAppForm: useAuthForm,
  withForm: withAuthForm,
} = createFormHook({
  formComponents: { SubmitButton },
  fieldContext: authFieldContext,
  fieldComponents: { TextField },
  formContext: authFormContext,
});

export { withAuthFieldGroup, withAuthForm, useAuthForm };
