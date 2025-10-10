import { createFormHook } from "@tanstack/react-form";

import {
  authFieldContext,
  authFormContext,
} from "@/features/auth/hooks/auth-form-context";
import { TextField } from "@/features/auth/components/fields/text";

const { useAppForm: useAuthForm } = createFormHook({
  fieldContext: authFieldContext,
  fieldComponents: { TextField },
  formContext: authFormContext,
  formComponents: {},
});

export { useAuthForm };
