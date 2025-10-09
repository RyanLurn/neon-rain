import { ThemeProvider } from "@/components/providers/theme";

function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      disableTransitionOnChange
      defaultTheme="system"
      attribute="class"
      enableSystem
    >
      {children}
    </ThemeProvider>
  );
}

export { AppProviders };
