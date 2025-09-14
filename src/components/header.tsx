import * as React from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function MainHeader({ children }: { children: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <Logo />
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto flex-shrink-0">
          <div className="flex items-center gap-2">
            {children}
            <ThemeToggle />
            </div>
        </div>
      </div>
    </header>
  );
}
