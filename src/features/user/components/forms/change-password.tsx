"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";

import {
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";
import { PasswordConfirmFieldGroup } from "@/features/auth/components/fields/password-confirm";
import { CloseFormButton } from "@/components/form/close-button";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { passwordValidator } from "@/features/auth/validators";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { authClient } from "@/features/auth/client";
import { useAppForm } from "@/hooks/use-app-form";

function ChangePasswordForm({
  className,
  onClose,
}: {
  onClose: () => void;
  className?: string;
}) {
  const changePasswordForm = useAppForm({
    onSubmit: async ({ value }) => {
      await authClient.changePassword(
        {
          revokeOtherSessions: value.revokeOtherSessions,
          currentPassword: value.currentPassword,
          newPassword: value.password,
        },
        {
          onSuccess: () => {
            toast.success("Your password has been updated successfully.");
            onClose();
          },
          onError: (context) => {
            setServerError(context.error.message);
          },
        }
      );
    },
    defaultValues: {
      revokeOtherSessions: false,
      confirmPassword: "",
      currentPassword: "",
      password: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await changePasswordForm.handleSubmit();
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
        <CardTitle>New Password</CardTitle>
        <CardDescription>
          Specify and confirm your new password.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {serverError && (
          <ErrorAlert
            errorTitle="Unable to update your password"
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
              <changePasswordForm.AppField
                children={(field) => (
                  <field.FormTextField
                    label="Current Password"
                    isDisabled={isDisabled}
                    type="password"
                    isRequired
                  />
                )}
                validators={{
                  onChange: passwordValidator,
                }}
                name="currentPassword"
              />
              <PasswordConfirmFieldGroup
                fields={{
                  confirmPassword: "confirmPassword",
                  password: "password",
                }}
                confirmPasswordLabel="Confirm New Password"
                passwordLabel="New Password"
                form={changePasswordForm}
                isDisabled={isDisabled}
              />
              <changePasswordForm.AppField
                children={(field) => (
                  <field.FormCheckboxField
                    label="Sign out of other devices"
                    isCheckedRequired={false}
                    isDisabled={isDisabled}
                  />
                )}
                name="revokeOtherSessions"
              />
            </FieldGroup>
            <FieldGroup className="flex flex-row justify-end">
              <CloseFormButton isDisabled={isDisabled} onClose={onClose} />
              <changePasswordForm.AppForm>
                <changePasswordForm.FormSubmitButton
                  loadingText="Updating..."
                  isDisabled={isDisabled}
                  text="Update password"
                />
              </changePasswordForm.AppForm>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { ChangePasswordForm };
