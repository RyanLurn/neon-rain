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

export { defaultSignUpValues, defaultSignInValues };
