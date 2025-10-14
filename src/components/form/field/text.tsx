import { HTMLInputTypeAttribute } from "react";

import { FieldError, FieldLabel, Field } from "@/components/ui/field";
import { useFieldContext } from "@/hooks/app-form-context";
import { Input } from "@/components/ui/input";

function FormTextField({
  isRequired,
  isDisabled,
  label,
  type,
}: {
  type: HTMLInputTypeAttribute;
  isDisabled: boolean;
  isRequired: boolean;
  label: string;
}) {
  const field = useFieldContext<string>();

  return (
    <Field data-invalid={!field.state.meta.isValid}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Input
        onChange={(event) => field.handleChange(event.target.value)}
        aria-invalid={!field.state.meta.isValid}
        value={field.state.value}
        onBlur={field.handleBlur}
        required={isRequired}
        disabled={isDisabled}
        name={field.name}
        id={field.name}
        type={type}
      />
      {!field.state.meta.isValid && (
        <FieldError errors={field.state.meta.errors}></FieldError>
      )}
    </Field>
  );
}

export { FormTextField };
