import { ShieldCheck, CircleUser, Settings2 } from "lucide-react";

import type { AccountTabType } from "@/features/user/types";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utilities";

function AccountTabButton({
  activeTab,
  switchTab,
  tab,
}: {
  switchTab: (tab: AccountTabType) => void;
  activeTab: AccountTabType;
  tab: AccountTabType;
}) {
  let Icon = <CircleUser />;

  switch (tab) {
    case "Preferences": {
      Icon = <Settings2 />;
      break;
    }
    case "Security": {
      Icon = <ShieldCheck />;
      break;
    }
    case "Profile": {
      Icon = <CircleUser />;
      break;
    }
  }

  return (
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
      <>
        {Icon}
        <span className="ml-1">{tab}</span>
      </>
    </Button>
  );
}

export { AccountTabButton };
