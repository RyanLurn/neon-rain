import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { betterAuth } from "better-auth";

import { serverEnvironmentVariables } from "@/lib/env/server";
import { sendEmail } from "@/features/email/utilities/send";
import { EmailType } from "@/features/email/types";
import { database } from "@/database/connection";

const auth = betterAuth({
  emailAndPassword: {
    sendResetPassword: async ({ user, url }) => {
      const resetPasswordEmail: EmailType = {
        html: `<p>Please click this link to reset your password: <a href="${url}" target="_blank">${url}</a></p>`,
        text: `Please click this link to reset your password: ${url}`,
        subject: "Reset your password",
        from: "support@neonrain.com",
        to: user.email,
      };
      await sendEmail(resetPasswordEmail);
    },
    requireEmailVerification:
      serverEnvironmentVariables.REQUIRE_EMAIL_VERIFICATION,
    revokeSessionsOnPasswordReset: true,
    enabled: true,
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const verificationEmail: EmailType = {
        html: `<p>Please click this link to verify your email: <a href="${url}" target="_blank">${url}</a></p>`,
        text: `Please click this link to verify your email: ${url}`,
        subject: "Verify your email address",
        from: "support@neonrain.com",
        to: user.email,
      };
      await sendEmail(verificationEmail);
    },
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
  },
  database: drizzleAdapter(database, {
    provider: "pg",
  }),
  secret: serverEnvironmentVariables.BETTER_AUTH_SECRET,
  baseURL: serverEnvironmentVariables.BETTER_AUTH_URL,
  plugins: [nextCookies()],
});

export { auth };
