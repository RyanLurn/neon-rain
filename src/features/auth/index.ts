import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { betterAuth } from "better-auth";

import { serverEnvironmentVariables } from "@/lib/env/server";
import { database } from "@/database/connection";

const auth = betterAuth({
  database: drizzleAdapter(database, {
    provider: "pg",
  }),
  secret: serverEnvironmentVariables.BETTER_AUTH_SECRET,
  baseURL: serverEnvironmentVariables.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
});

export { auth };
