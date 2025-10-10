import * as z from "zod";

import { signUpValidator } from "@/features/auth/validators";

type SignUpValuesType = z.infer<typeof signUpValidator>;

export type { SignUpValuesType };
