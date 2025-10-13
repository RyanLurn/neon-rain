"use client";

import { Settings, LogOut, User } from "lucide-react";

import {
  DropdownMenuSeparator,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenu,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/features/user/components/avatar";
import { authClient } from "@/features/auth/client";

function UserButton({ className }: { className?: string }) {
  const { data } = authClient.useSession();

  if (data === null) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={className}>
        <UserAvatar src={data.user.image ?? undefined}>
          <User />
        </UserAvatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>{data.user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Settings />
          Manage account
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { UserButton };
