import { notFound } from "next/navigation";
import * as z from "zod";

import { newPasswordPageSearchParametersValidator } from "@/features/auth/validators";
import { NewPasswordForm } from "@/features/auth/components/forms/new-password";
import { InvalidToken } from "@/features/auth/components/invalid-token";
import { cn } from "@/lib/utilities";

export default async function NewPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: undefined | string[] | string }>;
}) {
  const searchParametersObject = await searchParams;
  const result = newPasswordPageSearchParametersValidator.safeParse(
    searchParametersObject
  );

  if (result.success) {
    const token = "token" in result.data ? result.data.token : undefined;

    return (
      <div
        className={cn(
          "size-full",
          token && "flex items-center justify-center p-6 md:p-10"
        )}
      >
        {token ? (
          <div className="w-full max-w-sm">
            <NewPasswordForm token={token} />
          </div>
        ) : (
          <InvalidToken />
        )}
      </div>
    );
  } else {
    console.warn(
      "New password page received invalid search parameters",
      searchParametersObject
    );
    console.warn(z.prettifyError(result.error));
    notFound();
  }
}
