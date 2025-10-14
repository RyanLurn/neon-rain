import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

function AccountSecurityTab({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        Security
      </h2>
      <Separator className="my-2" />
      <div className="flex w-full items-center">
        <h3 className="text-md w-1/3 text-left font-semibold">Password</h3>
        <div className="flex flex-1 items-center justify-between">
          <p>********</p>
          <Button variant="ghost">Change password</Button>
        </div>
      </div>
    </div>
  );
}

export { AccountSecurityTab };
