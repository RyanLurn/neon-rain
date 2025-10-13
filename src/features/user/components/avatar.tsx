"use client";

import { ReactNode } from "react";

import { AvatarFallback, AvatarImage, Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utilities";

function UserAvatar({
  className,
  children,
  src,
}: {
  src?: undefined | string | Blob;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Avatar className={cn("size-10", className)}>
      <AvatarImage src={src} />
      <AvatarFallback>{children}</AvatarFallback>
    </Avatar>
  );
}

export { UserAvatar };
