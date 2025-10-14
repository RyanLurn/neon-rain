import { FormEvent, useState } from "react";
import { toast } from "sonner";

import { CardContent, CardHeader, CardTitle, Card } from "@/components/ui/card";
import { CloseFormButton } from "@/components/form/close-button";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { nameValidator } from "@/features/auth/validators";
import { authClient } from "@/features/auth/client";
import { useAppForm } from "@/hooks/use-app-form";

function ChangeNameForm({
  refetchUserData,
  className,
  onClose,
}: {
  refetchUserData: () => void;
  onClose: () => void;
  className?: string;
}) {
  const changeNameForm = useAppForm({
    onSubmit: async ({ value }) => {
      await authClient.updateUser(
        {
          name: value.name,
        },
        {
          onSuccess: () => {
            toast.success("Your name has been updated successfully");
            refetchUserData();
            onClose();
          },
          onError: (context) => {
            setServerError(context.error.message);
          },
        }
      );
    },
    defaultValues: {
      name: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await changeNameForm.handleSubmit();
    setIsDisabled(false);
  }

  function clearServerError() {
    if (serverError) {
      setServerError(null);
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Change Name</CardTitle>
      </CardHeader>
      <CardContent>
        {serverError && (
          <ErrorAlert
            errorTitle="Unable to update your name"
            errorMessage={serverError}
            className="mb-6"
          />
        )}
        <form
          onSubmit={(event) => void handleSubmit(event)}
          onFocus={clearServerError}
        >
          <FieldSet>
            <FieldGroup>
              <changeNameForm.AppField
                children={(field) => (
                  <field.FormTextField
                    isDisabled={isDisabled}
                    label="New Name"
                    type="text"
                    isRequired
                  />
                )}
                validators={{
                  onChange: nameValidator,
                }}
                name="name"
              />
            </FieldGroup>
            <FieldGroup className="flex flex-row justify-end">
              <CloseFormButton isDisabled={isDisabled} onClose={onClose} />
              <changeNameForm.AppForm>
                <changeNameForm.FormSubmitButton
                  loadingText="Updating..."
                  isDisabled={isDisabled}
                  text="Submit"
                />
              </changeNameForm.AppForm>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { ChangeNameForm };
