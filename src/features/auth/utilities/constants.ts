import { SignInValuesType, SignUpValuesType } from "@/features/auth/types";

const DEFAULT_SIGN_UP_VALUES: SignUpValuesType = {
  password: "",
  email: "",
  name: "",
};

const DEFAULT_SIGN_IN_VALUES: SignInValuesType = {
  password: "",
  email: "",
};

const EMAIL_VERIFICATION_COOLDOWN_SECONDS =
  process.env.NODE_ENV === "production" ? 60 : 10;

export {
  EMAIL_VERIFICATION_COOLDOWN_SECONDS,
  DEFAULT_SIGN_UP_VALUES,
  DEFAULT_SIGN_IN_VALUES,
};
