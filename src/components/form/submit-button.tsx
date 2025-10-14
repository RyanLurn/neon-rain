import { useFormContext } from "@/hooks/app-form-context";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

function FormSubmitButton({
  loadingText,
  isDisabled,
  text,
}: {
  isDisabled: boolean;
  loadingText: string;
  text: string;
}) {
  const form = useFormContext();

  return (
    <form.Subscribe<{
      canSubmit: boolean;
    }>
      children={({ canSubmit }) => (
        <Field>
          <Button
            aria-disabled={!canSubmit || isDisabled}
            disabled={!canSubmit || isDisabled}
            type="submit"
          >
            {isDisabled ? (
              <>
                <Spinner />
                {loadingText}
              </>
            ) : (
              text
            )}
          </Button>
        </Field>
      )}
      selector={(state) => ({
        canSubmit: state.canSubmit,
      })}
    />
  );
}

export { FormSubmitButton };
