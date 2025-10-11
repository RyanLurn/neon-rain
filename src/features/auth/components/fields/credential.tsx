import { passwordValidator, emailValidator } from "@/features/auth/validators";
import { defaultSignInValues } from "@/features/auth/utilities/constants";
import { withAuthFieldGroup } from "@/features/auth/hooks/use-auth-form";

const AuthCredentialFieldGroup = withAuthFieldGroup({
  render: function Render({ isDisabled, group }) {
    return (
      <>
        <group.AppField
          children={(field) => (
            <field.AuthTextField
              isDisabled={isDisabled}
              label="Email"
              type="email"
              isRequired
            />
          )}
          validators={{
            onChange: emailValidator,
          }}
          name="email"
        />
        <group.AppField
          children={(field) => (
            <field.AuthTextField
              isDisabled={isDisabled}
              label="Password"
              type="password"
              isRequired
            />
          )}
          validators={{
            onChange: passwordValidator,
          }}
          name="password"
        />
      </>
    );
  },
  props: {
    isDisabled: false,
  },
  defaultValues: defaultSignInValues,
});

export { AuthCredentialFieldGroup };
