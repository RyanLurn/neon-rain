"use client";

import { useForm } from "@tanstack/react-form";
import { FormEvent } from "react";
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
  FieldLabel,
  Field,
} from "@/components/ui/field";
import { defaultSignUpValues } from "@/features/auth/utilities/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function SignUpForm() {
  const signUpForm = useForm({
    onSubmit: ({ value }) => {
      console.log(value);
    },
    defaultValues: defaultSignUpValues,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signUpForm.handleSubmit();
    signUpForm.reset();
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
        <form onSubmit={(event) => void handleSubmit(event)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <signUpForm.Field
                children={(field) => (
                  <Input
                    onChange={(event) => field.handleChange(event.target.value)}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    placeholder="John Doe"
                    name={field.name}
                    type="text"
                    required
                  />
                )}
                name="name"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <signUpForm.Field
                children={(field) => (
                  <Input
                    onChange={(event) => field.handleChange(event.target.value)}
                    placeholder="m@example.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    name={field.name}
                    type="email"
                    required
                  />
                )}
                name="email"
              />
              <FieldDescription>Enter your best email</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <signUpForm.Field
                children={(field) => (
                  <Input
                    onChange={(event) => field.handleChange(event.target.value)}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    name={field.name}
                    type="password"
                    required
                  />
                )}
                name="password"
              />
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit">Create Account</Button>
                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  <span>Already have an account?</span>{" "}
                  <Link href="/sign-in">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}

export { SignUpForm };
