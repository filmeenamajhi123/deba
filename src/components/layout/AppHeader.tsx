import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Github } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { Link } from "@tanstack/react-router";

export function AppHeader() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border/60 glass px-3">
      <div className="flex items-center gap-2">
        <SidebarTrigger aria-label="Toggle sidebar" />
        <span className="hidden text-sm text-muted-foreground sm:inline">
          AI Debate — Learn Critical Thinking with AI
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
          <Link to="/debate">Start a Debate</Link>
        </Button>
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="GitHub">
          <Github className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
