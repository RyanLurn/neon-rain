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
import { passwordValidator, emailValidator } from "@/features/auth/validators";
import { FieldDescription, FieldGroup, Field } from "@/components/ui/field";
import { defaultSignInValues } from "@/features/auth/utilities/constants";
import { useAuthForm } from "@/features/auth/hooks/use-auth-form";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { authClient } from "@/features/auth/client";

function SignInForm() {
  const signInForm = useAuthForm({
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(value, {
        onError: (context) => {
          setServerError(context.error.message);
        },
        onSuccess: () => {
          redirect("/admin");
        },
      });
    },
    defaultValues: defaultSignInValues,
  });
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signInForm.handleSubmit();
    signInForm.reset();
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
          <FieldGroup>
            <signInForm.AppField
              children={(field) => (
                <field.TextField label="Email" type="email" isRequired />
              )}
              validators={{
                onChange: emailValidator,
              }}
              name="email"
            />
            <signInForm.AppField
              children={(field) => (
                <field.TextField label="Password" type="password" isRequired />
              )}
              validators={{
                onChange: passwordValidator,
              }}
              name="password"
            />
            <signInForm.AppForm>
              <signInForm.SubmitButton
                loadingText="Signing in..."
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
        </form>
      </CardContent>
    </Card>
  );
}

export { SignInForm };
