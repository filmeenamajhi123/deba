import { memo, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Timer, User, Volume2, VolumeX, Pause, Play } from "lucide-react";
import { TypingIndicator } from "./TypingIndicator";
import { topics } from "@/data/mockData";

export interface Msg {
  id: string;
  role: "user" | "ai";
  text: string;
  ts: number;
}

interface DebateArenaProps {
  topic: (typeof topics)[number];
  difficulty: string;
  personality: string;
  messages: Msg[];
  input: string;
  setInput: (val: string) => void;
  typing: boolean;
  round: number;
  seconds: number;
  running: boolean;
  finished: boolean;
  paused: boolean;
  onSend: () => void;
  speakingId: string | null;
  onSpeak: (text: string, id: string) => void;
  onTogglePause: () => void;
}

export const DebateArena = memo(function DebateArena({
  topic,
  difficulty,
  personality,
  messages,
  input,
  setInput,
  typing,
  round,
  seconds,
  running,
  finished,
  paused,
  onSend,
  speakingId,
  onSpeak,
  onTogglePause,
}: DebateArenaProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const mins = Math.floor(seconds / 60);
  const secs = (seconds % 60).toString().padStart(2, "0");

  return (
    <div className="flex min-h-0 flex-col gap-3 xl:sticky xl:top-20 xl:h-[calc(100vh_-_6rem)]">
      <Card className="flex items-center justify-between border-border/60 bg-card/90 p-3 backdrop-blur-sm">
        <div className="flex items-center gap-3 text-sm">
          <Badge
            variant={paused ? "destructive" : "secondary"}
            className="gap-1 font-mono transition-colors"
          >
            <Timer className="h-3 w-3" /> {mins}:{secs}
          </Badge>
          <Badge variant="outline" className="hidden sm:inline-flex border-primary/20">
            Round {round}
          </Badge>
          <Badge className="bg-primary/15 text-primary hover:bg-primary/25 transition-colors">
            {personality} AI
          </Badge>
          {running && !finished && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 ml-1 hover:bg-primary/10"
              onClick={onTogglePause}
              aria-label={paused ? "Resume debate" : "Pause debate"}
            >
              {paused ? (
                <Play className="h-4 w-4 text-primary" />
              ) : (
                <Pause className="h-4 w-4 text-primary" />
              )}
            </Button>
          )}
        </div>
        <div className="hidden text-xs text-muted-foreground sm:block">
          {topic.category} · {difficulty}
        </div>
      </Card>

      <Card className="flex min-h-0 flex-1 flex-col border-border/60 bg-card/90 backdrop-blur-sm shadow-xl">
        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40 transition-colors"
        >
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground animate-fade-in">
              <Bot className="mb-4 h-12 w-12 text-primary/50" />
              <p className="text-base font-medium text-foreground">Ready to start?</p>
              <p className="text-sm mt-1">Configure your debate and hit Start.</p>
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 animate-fade-in ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "ai" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`group relative max-w-[85%] sm:max-w-[78%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm border ${
                  m.role === "user"
                    ? "rounded-tr-sm bg-primary/95 text-primary-foreground border-primary"
                    : "rounded-tl-sm bg-muted/80 text-foreground border-border/40"
                }`}
              >
                {m.text}
                {m.role === "ai" && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={`absolute -right-10 bottom-0 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${speakingId === m.id ? "opacity-100" : ""}`}
                    aria-label={speakingId === m.id ? "Stop voice" : "Play voice"}
                    onClick={() => onSpeak(m.text, m.id)}
                  >
                    {speakingId === m.id ? (
                      <VolumeX className="h-4 w-4 text-destructive" />
                    ) : (
                      <Volume2 className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                    )}
                  </Button>
                )}
              </div>
              {m.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary shadow-sm">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
          {typing && <TypingIndicator />}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend();
          }}
          className="flex gap-2 border-t border-border/60 p-3 bg-muted/20"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              typing
                ? "AI is responding..."
                : paused
                  ? "Debate paused..."
                  : running
                    ? "Type your argument…"
                    : "Start the debate to begin"
            }
            disabled={!running || finished || paused || typing}
            aria-label="Your argument"
            className="border-border/60 focus-visible:ring-primary/50 bg-background"
          />
          <Button
            type="submit"
            disabled={!running || finished || paused || typing || !input.trim()}
            className="shrink-0 transition-transform active:scale-95"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>
    </div>
  );
});
