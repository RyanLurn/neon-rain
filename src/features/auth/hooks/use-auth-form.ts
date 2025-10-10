import { createFormHook } from "@tanstack/react-form";

import {
  authFieldContext,
  authFormContext,
} from "@/features/auth/hooks/auth-form-context";

const { useAppForm: useAuthForm } = createFormHook({
  fieldContext: authFieldContext,
  formContext: authFormContext,
  fieldComponents: {},
  formComponents: {},
});

export { useAuthForm };
