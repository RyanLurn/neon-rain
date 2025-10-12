"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import { toast } from "sonner";

import { EMAIL_VERIFICATION_COOLDOWN_SECONDS } from "@/features/auth/utilities/constants";
import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

function ResendButton() {
  const searchParameters = useSearchParams();
  const [isPending, setIsPending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = setInterval(
      () => setCooldown((seconds) => seconds - 1),
      1000
    );
    return () => clearInterval(interval);
  }, [cooldown]);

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
    setCooldown(EMAIL_VERIFICATION_COOLDOWN_SECONDS);
  }

  return (
    <Button
      onClick={() => void resendVerificationEmail()}
      disabled={isPending || cooldown > 0}
      className="self-center"
    >
      {isPending ? (
        <>
          <Spinner />
          Resending, please wait...
        </>
      ) : cooldown > 0 ? (
        <>
          <Timer />
          Please wait {cooldown} seconds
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
