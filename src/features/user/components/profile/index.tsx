import { UserProfileSidebar } from "@/features/user/components/profile/sidebar";
import { DialogContent } from "@/components/ui/dialog";
import { AccountTabType, UserType } from "@/features/user/types";
import { useState } from "react";
import { AcccountProfileTab } from "@/features/user/components/profile/sidebar/tabs/profile";
import { AccountSecurityTab } from "@/features/user/components/profile/sidebar/tabs/security";
import { AccountPreferencesTab } from "@/features/user/components/profile/sidebar/tabs/preferences";

const tabClassName =
  "flex-1 rounded-lg bg-background p-5 flex flex-col gap-y-2";

function UserProfile({ user }: { user: UserType }) {
  const [activeTab, setActiveTab] = useState<AccountTabType>("Profile");

  function switchTab(tab: AccountTabType) {
    setActiveTab(tab);
  }

  return (
    <DialogContent className="flex h-5/6 w-4xl gap-0 bg-sidebar p-0 sm:max-w-4xl">
      <UserProfileSidebar activeTab={activeTab} switchTab={switchTab} />
      {activeTab === "Profile" && (
        <AcccountProfileTab user={user} className={tabClassName} />
      )}
      {activeTab === "Security" && (
        <AccountSecurityTab className={tabClassName} />
      )}
      {activeTab === "Preferences" && (
        <AccountPreferencesTab className={tabClassName} />
      )}
    </DialogContent>
  );
}

export { UserProfile };
