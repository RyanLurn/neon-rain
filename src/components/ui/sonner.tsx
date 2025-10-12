"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";
import { useTheme } from "next-themes";

const Toaster = ({ ...properties }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      style={
        {
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--normal-bg": "var(--popover)",
        } as React.CSSProperties
      }
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      {...properties}
    />
  );
};

export { Toaster };
