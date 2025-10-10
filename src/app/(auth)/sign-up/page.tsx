import { SignUpForm } from "@/features/auth/components/forms/sign-up";

export default function SignUpPage() {
  return (
    <div className="flex size-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignUpForm />
      </div>
    </div>
  );
}
