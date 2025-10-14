import { passwordValidator } from "@/features/auth/validators";
import { withFieldGroup } from "@/hooks/use-app-form";

const PasswordConfirmFieldGroup = withFieldGroup({
  render: function Render({
    confirmPasswordLabel,
    passwordLabel,
    isDisabled,
    group,
  }) {
    return (
      <>
        <group.AppField
          children={(field) => (
            <field.FormTextField
              isDisabled={isDisabled}
              label={passwordLabel}
              type="password"
              isRequired
            />
          )}
          validators={{
            onChange: passwordValidator,
          }}
          name="password"
        />
        <group.AppField
          validators={{
            onChange: ({ fieldApi, value }) => {
              if (value !== fieldApi.form.getFieldValue("password")) {
                return {
                  message: "Password does not match",
                };
              }
              return undefined;
            },
            onChangeListenTo: ["password"],
          }}
          children={(field) => (
            <field.FormTextField
              label={confirmPasswordLabel}
              isDisabled={isDisabled}
              type="password"
              isRequired
            />
          )}
          name="confirmPassword"
        />
      </>
    );
  },
  props: {
    confirmPasswordLabel: "Confirm Password",
    passwordLabel: "Password",
    isDisabled: false,
  },
  defaultValues: {
    confirmPassword: "",
    password: "",
  },
});

export { PasswordConfirmFieldGroup };
