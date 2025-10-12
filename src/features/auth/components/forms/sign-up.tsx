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
import { DEFAULT_SIGN_UP_VALUES } from "@/features/auth/utilities/constants";
import { useAuthForm } from "@/features/auth/hooks/use-auth-form";
import { ErrorAlert } from "@/components/utilities/error-alert";
import { nameValidator } from "@/features/auth/validators";
import { authClient } from "@/features/auth/client";

function SignUpForm() {
  const signUpForm = useAuthForm({
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(
        {
          ...value,
          callbackURL: "/admin",
        },
        {
          onSuccess: () => {
            redirect(
              `/sign-up/verify-email?email=${encodeURIComponent(value.email)}`
            );
          },
          onError: (context) => {
            setServerError(context.error.message);
          },
        }
      );
    },
    defaultValues: {
      ...DEFAULT_SIGN_UP_VALUES,
      confirmPassword: "",
    },
  });
  const [serverError, setServerError] = useState<string | null>(null);
  // We manage the disabled state with React instead of TanStack Form's isSubmitting
  // Because we need to wait for Next.js redirect(), not just the form submission
  const [isDisabled, setIsDisabled] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsDisabled(true);
    await signUpForm.handleSubmit();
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
          <FieldSet>
            <FieldGroup>
              <signUpForm.AppField
                children={(field) => (
                  <field.AuthTextField
                    isDisabled={isDisabled}
                    label="Full Name"
                    type="text"
                    isRequired
                  />
                )}
                validators={{
                  onChange: nameValidator,
                }}
                name="name"
              />
              <AuthCredentialFieldGroup
                fields={{ password: "password", email: "email" }}
                isDisabled={isDisabled}
                form={signUpForm}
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
                  <field.AuthTextField
                    label="Confirm Password"
                    isDisabled={isDisabled}
                    type="password"
                    isRequired
                  />
                )}
                name="confirmPassword"
              />
            </FieldGroup>
            <FieldGroup>
              <signUpForm.AppForm>
                <signUpForm.AuthSubmitButton
                  loadingText="Signing up..."
                  isDisabled={isDisabled}
                  text="Create Account"
                />
              </signUpForm.AppForm>
              <Field>
                <FieldDescription className="px-6 text-center">
                  <span>Already have an account?</span>{" "}
                  <Link href="/sign-in">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}

export { SignUpForm };
