import { HTMLInputTypeAttribute } from "react";

import { useAuthFieldContext } from "@/features/auth/hooks/auth-form-context";
import { FieldError, FieldLabel, Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function AuthTextField({
  isRequired,
  label,
  type,
}: {
  type: HTMLInputTypeAttribute;
  isRequired: boolean;
  label: string;
}) {
  const authField = useAuthFieldContext<string>();

  return (
    <Field data-invalid={!authField.state.meta.isValid}>
      <FieldLabel htmlFor={authField.name}>{label}</FieldLabel>
      <Input
        onChange={(event) => authField.handleChange(event.target.value)}
        aria-invalid={!authField.state.meta.isValid}
        value={authField.state.value}
        onBlur={authField.handleBlur}
        name={authField.name}
        required={isRequired}
        id={authField.name}
        type={type}
      />
      {!authField.state.meta.isValid && (
        <FieldError errors={authField.state.meta.errors}></FieldError>
      )}
    </Field>
  );
}

export { AuthTextField };
