import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { debateTips, suggestedPhrases, scoreArgument } from "@/data/mockData";
import { Sparkles, Lightbulb, Wand2 } from "lucide-react";

export const Route = createFileRoute("/practice")({
  head: () => ({ meta: [{ title: "Practice Mode — AI Debate" }] }),
  component: PracticePage,
});

function PracticePage() {
  const [text, setText] = useState("");
  const [scores, setScores] = useState<ReturnType<typeof scoreArgument> | null>(null);

  function analyze() {
    if (!text.trim()) return;
    setScores(scoreArgument(text));
  }

  function insertPhrase(p: string) {
    setText((t) => (t ? `${t} ${p}` : p));
  }

  return (
    <div className="mx-auto max-w-6xl p-4 lg:p-6">
      <div className="mb-6 flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-neon" />
        <div>
          <h1 className="text-3xl font-bold">Practice Mode</h1>
          <p className="text-sm text-muted-foreground">
            Solo drills with AI-suggested phrasing and instant scoring.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Card className="border-border/60 bg-gradient-card p-4">
            <h3 className="text-sm font-semibold">Write your argument</h3>
            <Textarea
              rows={10}
              className="mt-2"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="State your claim. Add a reason. Back it with evidence. Tie it to impact."
            />
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{text.trim().split(/\s+/).filter(Boolean).length} words</span>
              <Button onClick={analyze} disabled={!text.trim()}>
                <Wand2 className="mr-2 h-4 w-4" /> Analyze
              </Button>
            </div>
          </Card>

          {scores && (
            <Card className="border-border/60 p-5 animate-slide-up">
              <h3 className="text-lg font-bold">Instant Feedback</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {scores.logic > 75
                  ? "Tight reasoning."
                  : "Add explicit connectors (because, therefore)."}{" "}
                {scores.creativity > 75
                  ? "Nice supporting detail."
                  : "Add one concrete example or stat."}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {Object.entries(scores).map(([k, v]) => (
                  <div key={k}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="capitalize">{k}</span>
                      <span className="font-semibold">{v}</span>
                    </div>
                    <Progress value={v} />
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card className="border-border/60 p-4">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Lightbulb className="h-4 w-4 text-neon" /> Suggested phrases
            </h3>
            <div className="flex flex-col gap-2">
              {suggestedPhrases.map((p) => (
                <button
                  key={p}
                  onClick={() => insertPhrase(p)}
                  className="rounded-md border border-border/60 bg-secondary/50 px-3 py-2 text-left text-xs transition hover:border-primary hover:bg-primary/10"
                >
                  {p}
                </button>
              ))}
            </div>
          </Card>

          <Card className="border-border/60 bg-gradient-card p-4">
            <h3 className="mb-2 text-sm font-semibold">Debate tips</h3>
            <ul className="space-y-2 text-xs">
              {debateTips.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">
                    tip
                  </Badge>
                  <span className="text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
