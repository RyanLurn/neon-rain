import { authClient } from "@/features/auth/client";

type UserType = typeof authClient.$Infer.Session.user;

export type { UserType };
