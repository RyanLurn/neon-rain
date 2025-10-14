import { AccountTabButton } from "@/features/user/components/profile/sidebar/tabs/button";
import { AccountTabType } from "@/features/user/types";

const tabs: AccountTabType[] = ["Profile", "Security", "Preferences"];

function AccountTabsList({
  activeTab,
  switchTab,
}: {
  switchTab: (tab: AccountTabType) => void;
  activeTab: AccountTabType;
}) {
  return (
    <div className="flex w-full flex-col gap-2">
      {tabs.map((tab) => (
        <AccountTabButton
          switchTab={switchTab}
          activeTab={activeTab}
          tab={tab}
          key={tab}
        />
      ))}
    </div>
  );
}

export { AccountTabsList };
