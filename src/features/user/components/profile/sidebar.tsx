import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function UserProfileSidebar() {
  return (
    <div className="h-full w-1/4 rounded-l-lg p-4">
      <DialogHeader>
        <DialogTitle>Account</DialogTitle>
        <DialogDescription>Manage your account information.</DialogDescription>
      </DialogHeader>
    </div>
  );
}

export { UserProfileSidebar };
