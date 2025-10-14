"use client";

import { Settings, User } from "lucide-react";

import {
  DropdownMenuSeparator,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenu,
} from "@/components/ui/dropdown-menu";
import { SignOutOption } from "@/features/user/components/button/sign-out";
import { UserProfile } from "@/features/user/components/profile";
import { UserAvatar } from "@/features/user/components/avatar";
import { DialogTrigger, Dialog } from "@/components/ui/dialog";
import { authClient } from "@/features/auth/client";

function UserButton({ className }: { className?: string }) {
  const { data } = authClient.useSession();

  if (data === null) return null;

  return (
    <Dialog>
      <DropdownMenu>
        <DropdownMenuTrigger className={className}>
          <UserAvatar src={data.user.image ?? undefined}>
            <User />
          </UserAvatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>{data.user.name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DialogTrigger asChild>
            <DropdownMenuItem>
              <Settings />
              Manage account
            </DropdownMenuItem>
          </DialogTrigger>
          <SignOutOption />
        </DropdownMenuContent>
      </DropdownMenu>
      <UserProfile user={data.user} />
    </Dialog>
  );
}

export { UserButton };
