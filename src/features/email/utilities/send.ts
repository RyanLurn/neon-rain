import { getTestMessageUrl } from "nodemailer";

import { getTransporter } from "@/features/email/transporter";
import { EmailType } from "@/features/email/types";

async function sendEmail({ subject, from, text, html, to }: EmailType) {
  const transporter = await getTransporter();
  await transporter.verify();
  const info = await transporter.sendMail({
    subject,
    html,
    text,
    from,
    to,
  });
  if (process.env.NODE_ENV !== "production") {
    console.log("Preview URL:", getTestMessageUrl(info));
  }
}

export { sendEmail };
