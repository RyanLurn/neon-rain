"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";
import { PasswordConfirmFieldGroup } from "@/features/auth/components/fields/password-confirm";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { authClient } from "@/features/auth/client";
import { useAppForm } from "@/hooks/use-app-form";

function NewPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const newPasswordForm = useAppForm({
    onSubmit: async ({ value }) => {
      await authClient.resetPassword(
        {
          newPassword: value.password,
          token,
        },
        {
          onSuccess: () => {
            toast.success(
              "Your password has been updated successfully. Please use the new password to sign in."
            );
            router.push("/sign-in");
          },
          onError: (context) => {
            setServerError(context.error.message);
          },
        }
      );
    },
    defaultValues: {
      confirmPassword: "",
      password: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await newPasswordForm.handleSubmit();
    setIsDisabled(false);
  }

  function clearServerError() {
    if (serverError) {
      setServerError(null);
    }
  }

  return (
    <Card>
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
              <PasswordConfirmFieldGroup
                fields={{
                  confirmPassword: "confirmPassword",
                  password: "password",
                }}
                confirmPasswordLabel="Confirm New Password"
                passwordLabel="New Password"
                isDisabled={isDisabled}
                form={newPasswordForm}
              />
              <newPasswordForm.AppForm>
                <newPasswordForm.FormSubmitButton
                  loadingText="Updating..."
                  isDisabled={isDisabled}
                  text="Update password"
                />
              </newPasswordForm.AppForm>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { NewPasswordForm };
