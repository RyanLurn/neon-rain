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
  passwordValidator,
  emailValidator,
  nameValidator,
} from "@/features/auth/validators";
import { FieldDescription, FieldGroup, Field } from "@/components/ui/field";
import { defaultSignUpValues } from "@/features/auth/utilities/constants";
import { useAuthForm } from "@/features/auth/hooks/use-auth-form";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

function SignUpForm() {
  const signUpForm = useAuthForm({
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(value, {
        onError: (context) => {
          setServerError(context.error.message);
        },
        onSuccess: () => {
          redirect("/admin");
        },
      });
    },
    defaultValues: {
      ...defaultSignUpValues,
      confirmPassword: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signUpForm.handleSubmit();
    signUpForm.reset();
  }

  function clearServerError() {
    if (serverError) {
      setServerError(null);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to sign up
        </CardDescription>
      </CardHeader>
      <CardContent>
        {serverError && (
          <ErrorAlert
            errorTitle="Unable to create your account"
            errorMessage={serverError}
            className="mb-6"
          />
        )}
        <form
          onSubmit={(event) => void handleSubmit(event)}
          onFocus={clearServerError}
        >
          <FieldGroup>
            <signUpForm.AppField
              children={(field) => (
                <field.TextField label="Full Name" type="text" />
              )}
              validators={{
                onChange: nameValidator,
              }}
              name="name"
            />
            <signUpForm.AppField
              children={(field) => (
                <field.TextField label="Email" type="email" />
              )}
              validators={{
                onChange: emailValidator,
              }}
              name="email"
            />
            <signUpForm.AppField
              children={(field) => (
                <field.TextField label="Password" type="password" />
              )}
              validators={{
                onChange: passwordValidator,
              }}
              name="password"
            />
            <signUpForm.AppField
              validators={{
                onChange: ({ fieldApi, value }) => {
                  if (value !== fieldApi.form.getFieldValue("password")) {
                    return {
                      message: "Passwords do not match",
                    };
                  }
                  return undefined;
                },
                onChangeListenTo: ["password"],
              }}
              children={(field) => (
                <field.TextField label="Confirm Password" type="password" />
              )}
              name="confirmPassword"
            />
            <signUpForm.Subscribe<{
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
                        Signing up...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                  <FieldDescription className="px-6 text-center">
                    <span>Already have an account?</span>{" "}
                    <Link
                      onNavigate={(event) =>
                        isSubmitting && event.preventDefault()
                      }
                      href="/sign-in"
                    >
                      Sign in
                    </Link>
                  </FieldDescription>
                </Field>
              )}
              selector={(state) => ({
                isSubmitting: state.isSubmitting,
                canSubmit: state.canSubmit,
              })}
            />
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}

export { SignUpForm };
