import { useState } from "react";

import { AccountPreferencesTab } from "@/features/user/components/profile/sidebar/tabs/preferences";
import { AccountSecurityTab } from "@/features/user/components/profile/sidebar/tabs/security";
import { AcccountProfileTab } from "@/features/user/components/profile/sidebar/tabs/profile";
import { UserProfileSidebar } from "@/features/user/components/profile/sidebar";
import { AccountTabType, UserType } from "@/features/user/types";
import { DialogContent } from "@/components/ui/dialog";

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
        <AcccountProfileTab className={tabClassName} user={user} />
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
