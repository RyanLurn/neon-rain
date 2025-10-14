import { ModeToggle } from "@/components/utilities/mode-toggle";
import { Separator } from "@/components/ui/separator";

function AccountPreferencesTab({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        Preferences
      </h2>
      <Separator className="my-2" />
      <div className="flex w-full items-center justify-between">
        <h3 className="text-md w-1/3 text-left font-semibold">Appearance</h3>
        <ModeToggle className="min-w-[8rem] justify-start" />
      </div>
    </div>
  );
}

export { AccountPreferencesTab };
