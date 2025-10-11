import { Suspense } from "react";

import {
  ResendButtonFallback,
  ResendButton,
} from "@/features/auth/components/verification/resend-button";

function ResendInstructions() {
  return (
    <div className="mt-4 flex flex-col gap-y-3">
      <p className="text-lg font-semibold">
        Cannot find the verification email we sent you?
      </p>
      <p className="leading-7">Please follow these steps:</p>
      <ol className="mb-2 ml-6 list-disc">
        <li>Check your spam/junk folder</li>
        <li>If you still cannot find it, click the button below.</li>
      </ol>
      <Suspense fallback={<ResendButtonFallback />}>
        <ResendButton />
      </Suspense>
    </div>
  );
}

export { ResendInstructions };
