import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AccountTabsList } from "@/features/user/components/profile/sidebar/tabs/list";
import { AccountTabType } from "@/features/user/types";

function UserProfileSidebar({
  activeTab,
  switchTab,
}: {
  switchTab: (tab: AccountTabType) => void;
  activeTab: AccountTabType;
}) {
  return (
    <div className="flex h-full w-1/4 flex-col gap-y-6 rounded-l-lg p-4">
      <DialogHeader>
        <DialogTitle>Account</DialogTitle>
        <DialogDescription>Manage your account information.</DialogDescription>
      </DialogHeader>
      <AccountTabsList activeTab={activeTab} switchTab={switchTab} />
    </div>
  );
}

export { UserProfileSidebar };
