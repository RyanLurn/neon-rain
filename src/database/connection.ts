import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { serverEnvironmentVariables } from "@/lib/env/server";

const sql = neon(serverEnvironmentVariables.DATABASE_URL);
const database = drizzle({ client: sql });

export { database };
