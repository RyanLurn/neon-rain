import { createFormHook } from "@tanstack/react-form";

import { fieldContext, formContext } from "@/hooks/app-form-context";
import { FormSubmitButton } from "@/components/form/submit-button";
import { FormTextField } from "@/components/form/field/text";

const { withFieldGroup, useAppForm, withForm } = createFormHook({
  formComponents: { FormSubmitButton },
  fieldComponents: { FormTextField },
  fieldContext: fieldContext,
  formContext: formContext,
});

export { withFieldGroup, useAppForm, withForm };
