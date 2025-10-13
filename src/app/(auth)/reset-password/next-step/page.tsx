import Link from "next/link";

export default function ResetPasswordNextStepPage() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-y-6">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
        Please check your email
      </h1>
      <div className="flex flex-col gap-y-2">
        <p className="text-xl text-muted-foreground">
          We have sent a password reset link to your email address. Please click
          the link in the email to reset your password.
        </p>
        <p className="text-xl text-muted-foreground">
          If you did not receive the email, please wait for a few minutes and
          don't forget to check your spam folder.
        </p>
        <p className="text-xl text-muted-foreground">
          If you followed the above instructions and still haven't found the
          email, you can try again by clicking this{" "}
          <Link
            className="text-yellow-400 underline-offset-4 hover:underline"
            href="/reset-password"
          >
            link
          </Link>
        </p>
      </div>
    </div>
  );
}
