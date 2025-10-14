import { passwordValidator, emailValidator } from "@/features/auth/validators";
import { DEFAULT_SIGN_IN_VALUES } from "@/features/auth/utilities/constants";
import { withFieldGroup } from "@/hooks/use-app-form";

const AuthCredentialFieldGroup = withFieldGroup({
  render: function Render({ isDisabled, group }) {
    return (
      <>
        <group.AppField
          children={(field) => (
            <field.FormTextField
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
            <field.FormTextField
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
  defaultValues: DEFAULT_SIGN_IN_VALUES,
  props: {
    isDisabled: false,
  },
});

export { AuthCredentialFieldGroup };
