import { authClient } from "@/features/auth/client";

type AccountTabType = "Preferences" | "Security" | "Profile";
type UserType = typeof authClient.$Infer.Session.user;

export type { AccountTabType, UserType };
