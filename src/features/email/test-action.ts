"use server";

import { testEmail } from "@/features/email/utilities/constants";
import { getTransporter } from "@/features/email/transporter";

async function sendTestEmail() {
  try {
    const transporter = await getTransporter();
    await transporter.verify();
    const result = await transporter.sendMail(testEmail);

    console.log("Test result:", result);
  } catch (error) {
    console.error("Test error:", error);
  }
}

export { sendTestEmail };
