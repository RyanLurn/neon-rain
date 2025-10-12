import { createTransport } from "nodemailer";
import "server-only";

import { createEtherealTransport } from "@/features/email/utilities/ethereal";
import { serverEnvironmentVariables } from "@/lib/env/server";

let transporter: Awaited<ReturnType<typeof createTransport>>;

async function getTransporter() {
  if (transporter) return transporter;

  // eslint-disable-next-line unicorn/prefer-ternary
  if (process.env.NODE_ENV === "production") {
    transporter = createTransport({
      auth: {
        user: serverEnvironmentVariables.SMTP_USERNAME,
        pass: serverEnvironmentVariables.SMTP_PASSWORD,
      },
      secure: serverEnvironmentVariables.SMTP_SECURITY === "TLS",
      port: serverEnvironmentVariables.SMTP_PORT,
      host: serverEnvironmentVariables.SMTP_HOST,
    });
  } else {
    transporter = await createEtherealTransport();
  }

  return transporter;
}

export { getTransporter };
