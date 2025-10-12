import { SignInValuesType, SignUpValuesType } from "@/features/auth/types";

const defaultSignUpValues: SignUpValuesType = {
  password: "",
  email: "",
  name: "",
};

const defaultSignInValues: SignInValuesType = {
  password: "",
  email: "",
};

const EMAIL_VERIFICATION_COOLDOWN_SECONDS =
  process.env.NODE_ENV === "production" ? 60 : 5;

export {
  EMAIL_VERIFICATION_COOLDOWN_SECONDS,
  defaultSignUpValues,
  defaultSignInValues,
};
