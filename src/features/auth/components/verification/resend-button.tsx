"use client";

import { useSearchParams } from "next/navigation";

import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

function ResendButton() {
  const searchParameters = useSearchParams();
  const email = searchParameters.get("email");

  async function resendVerificationEmail() {
    if (!email) return;

    await authClient.sendVerificationEmail({
      callbackURL: "/admin",
      email,
    });
  }

  return (
    <Button
      onClick={() => void resendVerificationEmail()}
      className="self-center"
    >
      Resend verification email
    </Button>
  );
}

function ResendButtonFallback() {
  return (
    <Button className="self-center" disabled>
      <Spinner />
      Please wait...
    </Button>
  );
}

export { ResendButtonFallback, ResendButton };
