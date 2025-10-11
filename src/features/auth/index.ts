import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { betterAuth } from "better-auth";

import { serverEnvironmentVariables } from "@/lib/env/server";
import { transporter } from "@/features/email/transporter";
import { database } from "@/database/connection";

const auth = betterAuth({
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      try {
        const result = await transporter.sendMail({
          html: `<p>Please click this link to verify your email: <a href="${url}">${url}</a></p>`,
          text: `Please click this link to verify your email: ${url}`,
          subject: "Verify your email address",
          from: "support@neonrain.com",
          to: user.email,
        });
        console.log("Verification email sent:", result);
      } catch (error) {
        console.error("Failed to send verification email:", error);
      }
    },
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
  },
  emailAndPassword: {
    requireEmailVerification: true,
    enabled: true,
  },
  database: drizzleAdapter(database, {
    provider: "pg",
  }),
  secret: serverEnvironmentVariables.BETTER_AUTH_SECRET,
  baseURL: serverEnvironmentVariables.BETTER_AUTH_URL,
  plugins: [nextCookies()],
});

export { auth };
