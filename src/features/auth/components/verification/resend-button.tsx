"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

function ResendButton() {
  const searchParameters = useSearchParams();
  const [isPending, setIsPending] = useState(false);

  const email = searchParameters.get("email");

  async function resendVerificationEmail() {
    if (!email) return;

    setIsPending(true);
    await authClient.sendVerificationEmail(
      {
        callbackURL: "/admin",
        email,
      },
      {
        onSuccess: () => {
          toast.success("Verification email sent. Please check your email.");
        },
        onError: (context) => {
          toast.error(context.error.message);
        },
      }
    );
    setIsPending(false);
  }

  return (
    <Button
      onClick={() => void resendVerificationEmail()}
      className="self-center"
      disabled={isPending}
    >
      {isPending ? (
        <>
          <Spinner />
          Resending, please wait...
        </>
      ) : (
        "Resend verification email"
      )}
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
