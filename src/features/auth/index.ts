import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth";

import { database } from "@/database/connection";

const auth = betterAuth({
  database: drizzleAdapter(database, {
    provider: "pg",
  }),
});

export { auth };
