import { createTransport } from "nodemailer";

import { serverEnvironmentVariables } from "@/lib/env/server";

const transporter = createTransport({
  auth: {
    user: serverEnvironmentVariables.SMTP_USERNAME,
    pass: serverEnvironmentVariables.SMTP_PASSWORD,
  },
  secure: serverEnvironmentVariables.SMTP_PORT === 465,
  port: serverEnvironmentVariables.SMTP_PORT,
  host: serverEnvironmentVariables.SMTP_HOST,
});

export { transporter };
