import { FieldError, FieldLabel, Field } from "@/components/ui/field";
import { useFieldContext } from "@/hooks/app-form-context";
import { Checkbox } from "@/components/ui/checkbox";

function FormCheckboxField({
  isCheckedRequired,
  isDisabled,
  label,
}: {
  isCheckedRequired: boolean;
  isDisabled: boolean;
  label: string;
}) {
  const field = useFieldContext<boolean>();

  return (
    <Field data-invalid={!field.state.meta.isValid} orientation="horizontal">
      <Checkbox
        onCheckedChange={(checked) =>
          field.handleChange(checked === "indeterminate" ? false : checked)
        }
        required={isCheckedRequired}
        checked={field.state.value}
        onBlur={field.handleBlur}
        disabled={isDisabled}
        name={field.name}
        id={field.name}
      />
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      {!field.state.meta.isValid && (
        <FieldError errors={field.state.meta.errors}></FieldError>
      )}
    </Field>
  );
}

export { FormCheckboxField };
