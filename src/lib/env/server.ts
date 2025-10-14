import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";

const serverEnvironmentVariables = createEnv({
  server: {
    REQUIRE_EMAIL_VERIFICATION: z
      .enum(["true", "false"])
      .pipe(z.transform((value) => value === "true")),
    DATABASE_POOLED_CONNECTION_STRING: z.url(),
    DATABASE_DIRECT_CONNECTION_STRING: z.url(),
    BETTER_AUTH_SECRET: z.string().min(1),
    SMTP_SECURITY: z.string().min(1),
    SMTP_USERNAME: z.string().min(1),
    SMTP_PASSWORD: z.string().min(1),
    SMTP_HOST: z.string().min(1),
    SMTP_PORT: z.coerce.number(),
    BETTER_AUTH_URL: z.url(),
  },
  experimental__runtimeEnv: process.env,
});

export { serverEnvironmentVariables };
