import { createFormHook } from "@tanstack/react-form";

import {
  authFieldContext,
  authFormContext,
} from "@/features/auth/hooks/auth-form-context";
import { AuthSubmitButton } from "@/features/auth/components/fields/submit-button";
import { AuthTextField } from "@/features/auth/components/fields/text";

const {
  withFieldGroup: withAuthFieldGroup,
  useAppForm: useAuthForm,
  withForm: withAuthForm,
} = createFormHook({
  formComponents: { AuthSubmitButton },
  fieldComponents: { AuthTextField },
  fieldContext: authFieldContext,
  formContext: authFormContext,
});

export { withAuthFieldGroup, withAuthForm, useAuthForm };
