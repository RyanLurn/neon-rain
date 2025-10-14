import { FormEvent, useState } from "react";

import { CardContent, CardHeader, CardTitle, Card } from "@/components/ui/card";
import { SuccessAlert } from "@/components/utilities/success-alert";
import { CloseFormButton } from "@/components/form/close-button";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { emailValidator } from "@/features/auth/validators";
import { authClient } from "@/features/auth/client";
import { useAppForm } from "@/hooks/use-app-form";

function ChangeEmailForm({
  refetchUserData,
  emailVerified,
  className,
  onClose,
}: {
  refetchUserData: () => void;
  emailVerified: boolean;
  onClose: () => void;
  className?: string;
}) {
  const changeEmailForm = useAppForm({
    onSubmit: async ({ value }) => {
      await authClient.changeEmail(
        {
          newEmail: value.newEmail,
          callbackURL: "/admin",
        },
        {
          onSuccess: () => {
            if (emailVerified) {
              setServerSuccess(
                "We have sent you a link to the email address you used to sign in. Please click the link to approve this change."
              );
            } else {
              setServerSuccess(
                "Your email has been updated. Please verify it."
              );
              refetchUserData();
            }
          },
          onError: (context) => {
            setServerError(context.error.message);
          },
        }
      );
    },
    defaultValues: {
      newEmail: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await changeEmailForm.handleSubmit();
    setIsDisabled(false);
  }

  function clearServerError(event: FormEvent<HTMLFormElement>) {
    if (serverError && event.target instanceof HTMLInputElement) {
      setServerError(null);
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Change Email</CardTitle>
      </CardHeader>
      <CardContent>
        {serverError && (
          <ErrorAlert
            errorTitle={
              emailVerified
                ? "Unable to send approval link"
                : "Unable to update your email"
            }
            errorMessage={serverError}
            className="mb-6"
          />
        )}
        {serverSuccess && (
          <SuccessAlert
            successTitle="Your request has been processed"
            successMessage={serverSuccess}
            className="mb-6"
          />
        )}
        <form
          onSubmit={(event) => void handleSubmit(event)}
          onFocus={(event) => clearServerError(event)}
        >
          <FieldSet>
            <FieldGroup>
              <changeEmailForm.AppField
                children={(field) => (
                  <field.FormTextField
                    isDisabled={isDisabled}
                    label="New Email"
                    type="email"
                    isRequired
                  />
                )}
                validators={{
                  onChange: emailValidator,
                }}
                name="newEmail"
              />
            </FieldGroup>
            <FieldGroup className="flex flex-row justify-end">
              <CloseFormButton isDisabled={isDisabled} onClose={onClose} />
              <changeEmailForm.AppForm>
                <changeEmailForm.FormSubmitButton
                  loadingText="Processing..."
                  isDisabled={isDisabled}
                  text="Submit"
                />
              </changeEmailForm.AppForm>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { ChangeEmailForm };
