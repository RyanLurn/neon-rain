import { drizzle } from "drizzle-orm/neon-http";

import { serverEnvironmentVariables } from "@/lib/env/server";
import * as authSchema from "@/database/schema/auth";

const database = drizzle({
  connection: serverEnvironmentVariables.DATABASE_POOLED_CONNECTION_STRING,
  schema: { ...authSchema },
});

export { database };
