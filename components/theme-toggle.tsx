"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSpacemanTheme } from "@space-man/react-theme-animation";

export function ThemeToggle() {
  const { toggleTheme, ref } = useSpacemanTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      ref={ref}
      className="h-9 w-9 relative rounded-full overflow-hidden"
      onClick={() => toggleTheme()}
    >
      <span className="absolute inset-0 rounded-full bg-primary/20 blur-xl transition-all duration-300 dark:bg-primary/10" />
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
