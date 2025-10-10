import { useAuthFormContext } from "@/features/auth/hooks/auth-form-context";
import { FieldDescription, Field } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

function SubmitButton({
  loadingText,
  children,
  text,
}: {
  children: React.ReactNode;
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
          <FieldDescription className="px-6 text-center">
            {children}
          </FieldDescription>
        </Field>
      )}
      selector={(state) => ({
        isSubmitting: state.isSubmitting,
        canSubmit: state.canSubmit,
      })}
    />
  );
}

export { SubmitButton };
