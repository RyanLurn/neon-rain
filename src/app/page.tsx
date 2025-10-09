import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex h-screen w-screen flex-col items-center justify-center gap-y-5">
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <Button>Button</Button>
    </main>
  );
}
