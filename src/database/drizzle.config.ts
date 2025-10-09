import { defineConfig } from "drizzle-kit";

import { serverEnvironmentVariables } from "@/lib/env/server";

export default defineConfig({
  dbCredentials: {
    url: serverEnvironmentVariables.DATABASE_URL,
  },
  out: "./src/database/migrations",
  schema: "./src/database/schema",
  dialect: "postgresql",
});
