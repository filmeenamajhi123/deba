import { memo } from "react";
import { Bot } from "lucide-react";

export const TypingIndicator = memo(function TypingIndicator() {
  return (
    <div className="flex gap-2 animate-fade-in">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground shadow-glow">
        <Bot className="h-4 w-4" />
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-3 shadow-sm border border-border/40">
        <span className="inline-flex gap-1">
          <span
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60"
            style={{ animationDelay: "300ms" }}
          />
        </span>
      </div>
    </div>
  );
});
