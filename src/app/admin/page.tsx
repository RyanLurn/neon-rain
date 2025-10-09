import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/features/auth";

export default async function AdminPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  return (
    <div className="flex size-full flex-col items-center justify-center gap-y-5">
      <h1 className="text-2xl font-bold">
        Welcome back, admin {session.user.name}
      </h1>
    </div>
  );
}
