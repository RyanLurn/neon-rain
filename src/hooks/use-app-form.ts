import { createFormHook } from "@tanstack/react-form";

import { fieldContext, formContext } from "@/hooks/app-form-context";

const { withFieldGroup, useAppForm, withForm } = createFormHook({
  fieldContext: fieldContext,
  formContext: formContext,
  fieldComponents: {},
  formComponents: {},
});

export { withFieldGroup, useAppForm, withForm };
