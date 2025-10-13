import { ResetPasswordForm } from "@/features/auth/components/forms/reset-password";

export default function ResetPasswordPage() {
  return (
    <div className="flex size-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <ResetPasswordForm />
      </div>
    </div>
  );
}
