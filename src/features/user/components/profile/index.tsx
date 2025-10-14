import { UserProfileSidebar } from "@/features/user/components/profile/sidebar";
import { DialogContent } from "@/components/ui/dialog";
import { AccountTabType, UserType } from "@/features/user/types";
import { useState } from "react";

function UserProfile({ user }: { user: UserType }) {
  const [activeTab, setActiveTab] = useState<AccountTabType>("Profile");

  function switchTab(tab: AccountTabType) {
    setActiveTab(tab);
  }

  return (
    <DialogContent className="flex h-5/6 w-4xl gap-0 bg-sidebar p-0 sm:max-w-4xl">
      <UserProfileSidebar activeTab={activeTab} switchTab={switchTab} />
      <div className="flex-1 rounded-lg bg-background p-4">
        Active tab: {activeTab}
      </div>
    </DialogContent>
  );
}

export { UserProfile };
