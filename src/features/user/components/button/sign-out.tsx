import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { authClient } from "@/features/auth/client";
import { Spinner } from "@/components/ui/spinner";

function SignOutOption() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut(event: Event) {
    event.preventDefault();
    try {
      setIsSigningOut(true);
      await authClient.signOut();
      router.push("/sign-in");
    } catch {
      toast.error("Failed to sign out");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <DropdownMenuItem
      onSelect={(event) => void handleSignOut(event)}
      disabled={isSigningOut}
    >
      {isSigningOut ? (
        <>
          <Spinner />
          Signing out...
        </>
      ) : (
        <>
          <LogOut /> Sign out
        </>
      )}
    </DropdownMenuItem>
  );
}

export { SignOutOption };
