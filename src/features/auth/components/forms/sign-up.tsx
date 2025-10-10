"use client";

import { useForm } from "@tanstack/react-form";
import { TriangleAlert } from "lucide-react";
import { FormEvent, useState } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";

import {
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldError,
  Field,
} from "@/components/ui/field";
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
import { AlertDescription, AlertTitle, Alert } from "@/components/ui/alert";
import { defaultSignUpValues } from "@/features/auth/utilities/constants";
import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function SignUpForm() {
  const signUpForm = useForm({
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
          <Alert variant="destructive" className="mb-6">
            <TriangleAlert />
            <AlertTitle>Unable to create your account</AlertTitle>
            <AlertDescription>{serverError}</AlertDescription>
          </Alert>
        )}
        <form
          onSubmit={(event) => void handleSubmit(event)}
          onFocus={clearServerError}
        >
          <FieldGroup>
            <signUpForm.Field
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>
                  <Input
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    placeholder="John Doe"
                    name={field.name}
                    type="text"
                    required
                  />
                  {!field.state.meta.isValid && (
                    <FieldError errors={field.state.meta.errors}></FieldError>
                  )}
                </Field>
              )}
              validators={{
                onChange: nameValidator,
              }}
              name="name"
            />
            <signUpForm.Field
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
            <signUpForm.Field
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
            <signUpForm.Field
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor="confirmPassword">
                    Confirm Password
                  </FieldLabel>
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
