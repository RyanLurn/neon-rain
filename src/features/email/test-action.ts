"use server";

import { testEmail } from "@/features/email/utilities/constants";
import { transporter } from "@/features/email/transporter";

async function sendTestEmail() {
  try {
    const result = await transporter.sendMail(testEmail);

    console.log("Test result:", result);
  } catch (error) {
    console.error("Test error:", error);
  }
}

export { sendTestEmail };
