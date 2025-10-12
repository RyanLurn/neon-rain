"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import { useAtom } from "jotai";
import { toast } from "sonner";

import { resendCooldownAtom } from "@/features/auth/atoms/resend-cooldown";
import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

function ResendButton() {
  const searchParameters = useSearchParams();
  const [isPending, setIsPending] = useState(false);
  const [cooldown, dispatch] = useAtom(resendCooldownAtom);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timeout = setTimeout(() => dispatch("tick"), 1000);
    return () => {
      clearTimeout(timeout);
    };
  }, [dispatch, cooldown]);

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
    dispatch("start");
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

export default ResendButton;
export { ResendButtonFallback };
