import { passwordValidator } from "@/features/auth/validators";
import { withFieldGroup } from "@/hooks/use-app-form";

const PasswordConfirmFieldGroup = withFieldGroup({
  render: function Render({ isDisabled, group }) {
    return (
      <>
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
              label="Confirm Password"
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
  defaultValues: {
    confirmPassword: "",
    password: "",
  },
  props: {
    isDisabled: false,
  },
});

export { PasswordConfirmFieldGroup };
