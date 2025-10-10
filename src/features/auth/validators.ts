import * as z from "zod";

const signUpValidator = z.object({
  password: z.string().min(8, "Password must be at least 8 characters long"),
  name: z.string().min(3, "Name must be at least 3 characters long"),
  email: z.email("Invalid email"),
});

export { signUpValidator };
