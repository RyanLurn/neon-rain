import { AccountTabType } from "@/features/user/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utilities";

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
        <Button
          className={cn(
            "w-full justify-start",
            activeTab === tab &&
              "bg-accent text-accent-foreground dark:bg-accent/50"
          )}
          onClick={() => switchTab(tab)}
          variant="ghost"
          key={tab}
        >
          {tab}
        </Button>
      ))}
    </div>
  );
}

export { AccountTabsList };
