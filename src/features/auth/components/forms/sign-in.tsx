"use client";

import { useForm } from "@tanstack/react-form";
import { TriangleAlert } from "lucide-react";
import { FormEvent, useState } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";

import {
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Field,
} from "@/components/ui/field";
import {
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";
import { passwordValidator, emailValidator } from "@/features/auth/validators";
import { AlertDescription, AlertTitle, Alert } from "@/components/ui/alert";
import { defaultSignInValues } from "@/features/auth/utilities/constants";
import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function SignInForm() {
  const signInForm = useForm({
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
          <Alert variant="destructive" className="mb-6">
            <TriangleAlert />
            <AlertTitle>Unable to sign in</AlertTitle>
            <AlertDescription>{serverError}</AlertDescription>
          </Alert>
        )}
        <form
          onSubmit={(event) => void handleSubmit(event)}
          onFocus={clearServerError}
        >
          <FieldGroup>
            <signInForm.Field
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                    placeholder="m@example.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    name={field.name}
                    type="email"
                    required
                  />
                  {!field.state.meta.isValid && (
                    <FieldError errors={field.state.meta.errors}></FieldError>
                  )}
                </Field>
              )}
              validators={{
                onChange: emailValidator,
              }}
              name="email"
            />
            <signInForm.Field
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    name={field.name}
                    type="password"
                    required
                  />
                  {!field.state.meta.isValid && (
                    <FieldError errors={field.state.meta.errors}></FieldError>
                  )}
                </Field>
              )}
              validators={{
                onChange: passwordValidator,
              }}
              name="password"
            />
            <signInForm.Subscribe<{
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
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                  <FieldDescription className="px-6 text-center">
                    <span>Don't have an account?</span>{" "}
                    <Link
                      onNavigate={(event) =>
                        isSubmitting && event.preventDefault()
                      }
                      href="/sign-up"
                    >
                      Sign up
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

export { SignInForm };
