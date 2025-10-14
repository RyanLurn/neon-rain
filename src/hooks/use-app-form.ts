import { createFormHook } from "@tanstack/react-form";

import { fieldContext, formContext } from "@/hooks/app-form-context";
import { FormCheckboxField } from "@/components/form/field/checkbox";
import { FormSubmitButton } from "@/components/form/submit-button";
import { FormTextField } from "@/components/form/field/text";

const { withFieldGroup, useAppForm, withForm } = createFormHook({
  fieldComponents: { FormCheckboxField, FormTextField },
  formComponents: { FormSubmitButton },
  fieldContext: fieldContext,
  formContext: formContext,
});

export { withFieldGroup, useAppForm, withForm };
