import { useState } from "react";

import { ChangePasswordForm } from "@/features/user/components/forms/change-password";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/features/auth/client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utilities";

function AccountSecurityTab({ className }: { className?: string }) {
  const { isPending, data } = authClient.useSession();
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  function closeChangePasswordForm() {
    setIsChangingPassword(false);
  }

  return (
    <div className={className}>
      <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        Security
      </h2>
      <Separator className="my-2" />
      <div
        className={cn(
          "flex w-full items-center",
          isChangingPassword && "justify-between"
        )}
      >
        <h3 className="text-md w-1/3 text-left font-semibold">Password</h3>
        {isChangingPassword ? (
          <ChangePasswordForm
            onClose={closeChangePasswordForm}
            className="w-3/5"
          />
        ) : (
          <div className="flex flex-1 items-center justify-between">
            <p>********</p>
            <Button
              onClick={() => setIsChangingPassword(true)}
              disabled={data === null || isPending}
              variant="ghost"
            >
              Change password
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export { AccountSecurityTab };
