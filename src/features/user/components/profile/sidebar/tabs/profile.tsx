import { useState } from "react";

import type { UserType } from "@/features/user/types";

import { ChangeNameForm } from "@/features/user/components/forms/change-name";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utilities";

function AcccountProfileTab({
  className,
  user,
}: {
  className?: string;
  user: UserType;
}) {
  const [isChangingName, setIsChangingName] = useState(false);

  function closeChangeNameForm() {
    setIsChangingName(false);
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
          <ChangeNameForm onClose={closeChangeNameForm} className="w-1/2" />
        ) : (
          <div className="flex flex-1 items-center justify-between">
            <p>{user.name}</p>
            <Button onClick={() => setIsChangingName(true)} variant="ghost">
              Change name
            </Button>
          </div>
        )}
      </div>
      <Separator className="my-2" />
      <div className="flex w-full items-center">
        <h3 className="text-md w-1/3 text-left font-semibold">Email address</h3>
        <div className="flex flex-1 items-center justify-between">
          <p>{user.email}</p>
          <Button variant="ghost">Change email</Button>
        </div>
      </div>
    </div>
  );
}

export { AcccountProfileTab };
