import { createFormHook } from "@tanstack/react-form";

import {
  authFieldContext,
  authFormContext,
} from "@/features/auth/hooks/auth-form-context";
import { SubmitButton } from "@/features/auth/components/forms/submit-button";
import { TextField } from "@/features/auth/components/fields/text";

const { useAppForm: useAuthForm } = createFormHook({
  formComponents: { SubmitButton },
  fieldContext: authFieldContext,
  fieldComponents: { TextField },
  formContext: authFormContext,
});

export { useAuthForm };
