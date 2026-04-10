"use client";

import { Zap } from "lucide-react";

export function SparkHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">SPARK</span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#ideas"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Ideas
          </a>
          <a
            href="#submit"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Submit
          </a>
          <a
            href="#about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            Student Innovation
          </span>
        </div>
      </div>
    </header>
  );
}
