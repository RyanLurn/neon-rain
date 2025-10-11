import { useAuthFormContext } from "@/features/auth/hooks/auth-form-context";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

function AuthSubmitButton({
  loadingText,
  text,
}: {
  loadingText: string;
  text: string;
}) {
  const authForm = useAuthFormContext();

  return (
    <authForm.Subscribe<{
      isSubmitting: boolean;
      canSubmit: boolean;
    }>
      children={({ isSubmitting, canSubmit }) => (
        <Field>
          <Button
            aria-disabled={!canSubmit}
            disabled={!canSubmit}
            type="submit"
          >
            {isSubmitting ? (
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
        isSubmitting: state.isSubmitting,
        canSubmit: state.canSubmit,
      })}
    />
  );
}

export { AuthSubmitButton };
