"use client";

import { ShieldAlert, Settings, LogOut, User } from "lucide-react";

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
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utilities";

function UserButton({ className }: { className?: string }) {
  const { isPending, error, data } = authClient.useSession();

  if (isPending)
    return (
      <UserAvatar className={className}>
        <Spinner />
      </UserAvatar>
    );

  if (error)
    return (
      <UserAvatar className={cn("text-destructive", className)}>
        <ShieldAlert />
      </UserAvatar>
    );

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
