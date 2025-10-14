import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UserType } from "@/features/user/types";

function UserProfile({ user }: { user: UserType }) {
  return (
    <DialogContent>
      <DialogHeader className="sr-only">
        <DialogTitle>Manage your account</DialogTitle>
      </DialogHeader>
      Hello, {user.name}
    </DialogContent>
  );
}

export { UserProfile };
