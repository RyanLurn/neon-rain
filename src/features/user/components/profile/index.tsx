import { UserProfileSidebar } from "@/features/user/components/profile/sidebar";
import { DialogContent } from "@/components/ui/dialog";
import { UserType } from "@/features/user/types";

function UserProfile({ user }: { user: UserType }) {
  return (
    <DialogContent className="flex h-5/6 w-4xl gap-0 bg-sidebar p-0 sm:max-w-4xl">
      <UserProfileSidebar />
      <div className="flex-1 rounded-lg bg-background p-4">
        Hello, {user.name}
      </div>
    </DialogContent>
  );
}

export { UserProfile };
