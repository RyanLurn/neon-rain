"use client";

import { FormEvent, useState } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";

import {
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";
import {
  FieldDescription,
  FieldGroup,
  FieldSet,
  Field,
} from "@/components/ui/field";
import { AuthCredentialFieldGroup } from "@/features/auth/components/fields/credential";
import { DEFAULT_SIGN_IN_VALUES } from "@/features/auth/utilities/constants";
import { useAuthForm } from "@/features/auth/hooks/use-auth-form";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { authClient } from "@/features/auth/client";

function SignInForm() {
  const signInForm = useAuthForm({
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(
        {
          ...value,
          callbackURL: "/admin",
        },
        {
          onError: (context) => {
            if (context.error.status === 403) {
              redirect(
                `/sign-in/verify-email?email=${encodeURIComponent(value.email)}`
              );
            } else {
              setServerError(context.error.message);
            }
          },
        }
      );
    },
    defaultValues: DEFAULT_SIGN_IN_VALUES,
  });
  const [serverError, setServerError] = useState<string | null>(null);
  // We manage the disabled state with React instead of TanStack Form's isSubmitting
  // Because we need to wait for Next.js redirect(), not just the form submission
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await signInForm.handleSubmit();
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
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>Sign in to your account</CardDescription>
      </CardHeader>
      <CardContent>
        {serverError && (
          <ErrorAlert
            errorTitle="Unable to sign in"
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
              <AuthCredentialFieldGroup
                fields={{ password: "password", email: "email" }}
                isDisabled={isDisabled}
                form={signInForm}
              />
              <Field>
                <Link
                  className="text-sm underline-offset-4 hover:underline"
                  href="/reset-password"
                >
                  Forgot your password? Click here to reset.
                </Link>
              </Field>
            </FieldGroup>
            <FieldGroup>
              <signInForm.AppForm>
                <signInForm.AuthSubmitButton
                  loadingText="Signing in..."
                  isDisabled={isDisabled}
                  text="Sign in"
                />
              </signInForm.AppForm>
              <Field>
                <FieldDescription className="px-6 text-center">
                  <span>Don't have an account?</span>{" "}
                  <Link href="/sign-up">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { SignInForm };
