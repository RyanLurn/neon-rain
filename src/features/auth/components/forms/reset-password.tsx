"use client";

import { FormEvent, useState } from "react";

import {
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";
import { SuccessAlert } from "@/components/utilities/success-alert";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { emailValidator } from "@/features/auth/validators";
import { authClient } from "@/features/auth/client";
import { useAppForm } from "@/hooks/use-app-form";

function ResetPasswordForm() {
  const resetPasswordForm = useAppForm({
    onSubmit: async ({ value }) => {
      await authClient.requestPasswordReset(
        {
          redirectTo: "/new-password",
          email: value.email,
        },
        {
          onSuccess: () => {
            setServerSuccess(
              "If the submitted email exists in our system, check your inbox for the password reset link"
            );
            resetPasswordForm.reset();
          },
          onError: (context) => {
            setServerError(context.error.message);
          },
        }
      );
    },
    defaultValues: {
      email: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await resetPasswordForm.handleSubmit();
    setIsDisabled(false);
  }

  function clearServerMessage() {
    if (serverError) {
      setServerError(null);
    }
    if (serverSuccess) {
      setServerSuccess(null);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reset Password</CardTitle>
        <CardDescription>
          Enter your email below so we can send you a link to reset your
          password.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {serverError && (
          <ErrorAlert
            errorTitle="Unable to send password reset link"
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
          onFocus={clearServerMessage}
        >
          <FieldSet>
            <FieldGroup>
              <resetPasswordForm.AppField
                children={(field) => (
                  <field.FormTextField
                    isDisabled={isDisabled}
                    label="Email"
                    type="email"
                    isRequired
                  />
                )}
                validators={{
                  onChange: emailValidator,
                }}
                name="email"
              />
              <resetPasswordForm.AppForm>
                <resetPasswordForm.FormSubmitButton
                  loadingText="Sending..."
                  isDisabled={isDisabled}
                  text="Confirm"
                />
              </resetPasswordForm.AppForm>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { ResetPasswordForm };
