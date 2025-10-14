import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

function CloseFormButton({
  text = "Close",
  isDisabled,
  onClose,
}: {
  isDisabled: boolean;
  onClose: () => void;
  text?: string;
}) {
  return (
    <Field>
      <Button
        aria-disabled={isDisabled}
        disabled={isDisabled}
        variant="secondary"
        onClick={onClose}
        type="button"
      >
        {text}
      </Button>
    </Field>
  );
}

export { CloseFormButton };
