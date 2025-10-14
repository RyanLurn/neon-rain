import { BadgeAlert, BadgeCheck } from "lucide-react";
import { useState } from "react";

import { ChangeEmailForm } from "@/features/user/components/forms/change-email";
import { ChangeNameForm } from "@/features/user/components/forms/change-name";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/features/auth/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utilities";

function AcccountProfileTab({ className }: { className?: string }) {
  const { isPending, refetch, data } = authClient.useSession();
  const [isChangingName, setIsChangingName] = useState(false);
  const [isChangingEmail, setIsChangingEmail] = useState(false);

  function closeChangeNameForm() {
    setIsChangingName(false);
  }

  function closeChangeEmailForm() {
    setIsChangingEmail(false);
  }

  return (
    <div className={className}>
      <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        Profile details
      </h2>
      <Separator className="my-2" />
      <div
        className={cn(
          "flex w-full items-center",
          isChangingName && "justify-between"
        )}
      >
        <h3 className="text-md w-1/3 text-left font-semibold">Name</h3>
        {isChangingName ? (
          <ChangeNameForm
            onClose={closeChangeNameForm}
            refetchUserData={refetch}
            className="w-1/2"
          />
        ) : (
          <div className="flex flex-1 items-center justify-between">
            {data && !isPending ? (
              <p>{data.user.name}</p>
            ) : (
              <Skeleton className="h-5 w-25" />
            )}
            <Button
              onClick={() => setIsChangingName(true)}
              disabled={data === null || isPending}
              variant="ghost"
            >
              Change name
            </Button>
          </div>
        )}
      </div>
      <Separator className="my-2" />
      <div
        className={cn(
          "flex w-full items-center",
          isChangingEmail && "justify-between"
        )}
      >
        <h3 className="text-md w-1/3 text-left font-semibold">Email address</h3>
        {isChangingEmail ? (
          data && (
            <ChangeEmailForm
              emailVerified={data.user.emailVerified}
              onClose={closeChangeEmailForm}
              refetchUserData={refetch}
              className="w-1/2"
            />
          )
        ) : (
          <div className="flex flex-1 items-center justify-between">
            {data && !isPending ? (
              <div className="flex flex-col gap-y-1">
                <p>{data.user.email}</p>
                <Badge
                  variant={data.user.emailVerified ? "verified" : "unverified"}
                >
                  {data.user.emailVerified ? (
                    <>
                      <BadgeCheck />
                      Verified
                    </>
                  ) : (
                    <>
                      <BadgeAlert />
                      Unverified
                    </>
                  )}
                </Badge>
              </div>
            ) : (
              <Skeleton className="h-5 w-60" />
            )}
            <Button
              onClick={() => setIsChangingEmail(true)}
              disabled={data === null || isPending}
              variant="ghost"
            >
              Change email
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export { AcccountProfileTab };
