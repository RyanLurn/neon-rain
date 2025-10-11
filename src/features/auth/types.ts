import * as z from "zod";

import { signInValidator, signUpValidator } from "@/features/auth/validators";

type SignUpValuesType = z.infer<typeof signUpValidator>;
type SignInValuesType = z.infer<typeof signInValidator>;

export type { SignUpValuesType, SignInValuesType };
