import { timestamp, pgTable, boolean, text } from "drizzle-orm/pg-core";

const user = pgTable("user", {
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  id: text("id").primaryKey(),
  image: text("image"),
});

const session = pgTable("session", {
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  id: text("id").primaryKey(),
});

const account = pgTable("account", {
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  providerId: text("provider_id").notNull(),
  accountId: text("account_id").notNull(),
  refreshToken: text("refresh_token"),
  accessToken: text("access_token"),
  id: text("id").primaryKey(),
  password: text("password"),
  idToken: text("id_token"),
  scope: text("scope"),
});

const verification = pgTable("verification", {
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  id: text("id").primaryKey(),
});

export { verification, session, account, user };
