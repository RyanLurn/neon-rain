import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { getTestMessageUrl } from "nodemailer";
import { betterAuth } from "better-auth";

import { serverEnvironmentVariables } from "@/lib/env/server";
import { getTransporter } from "@/features/email/transporter";
import { database } from "@/database/connection";

const auth = betterAuth({
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const transporter = await getTransporter();
      await transporter.verify();
      const info = await transporter.sendMail({
        html: `<p>Please click this link to verify your email: <a href="${url}" target="_blank">${url}</a></p>`,
        text: `Please click this link to verify your email: ${url}`,
        subject: "Verify your email address",
        from: "support@neonrain.com",
        to: user.email,
      });
      if (process.env.NODE_ENV !== "production") {
        console.log("Preview URL:", getTestMessageUrl(info));
      }
    },
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
  },
  emailAndPassword: {
    sendResetPassword: async ({ user, url }) => {
      const transporter = await getTransporter();
      await transporter.verify();
      const info = await transporter.sendMail({
        html: `<p>Please click this link to reset your password: <a href="${url}" target="_blank">${url}</a></p>`,
        text: `Please click this link to reset your password: ${url}`,
        subject: "Reset your password",
        from: "support@neonrain.com",
        to: user.email,
      });
      if (process.env.NODE_ENV !== "production") {
        console.log("Preview URL:", getTestMessageUrl(info));
      }
    },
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
