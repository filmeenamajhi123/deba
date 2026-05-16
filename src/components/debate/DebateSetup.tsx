import { memo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, RotateCcw } from "lucide-react";
import { topics, type AIPersonality, type Difficulty, type Side } from "@/data/mockData";

interface DebateSetupProps {
  topicId: string;
  setTopicId: (v: string) => void;
  difficulty: Difficulty;
  setDifficulty: (v: Difficulty) => void;
  personality: AIPersonality;
  setPersonality: (v: AIPersonality) => void;
  side: Side;
  setSide: (v: Side) => void;
  running: boolean;
  finished: boolean;
  startDebate: () => void;
  finish: () => void;
  reset: () => void;
}

export const DebateSetup = memo(function DebateSetup({
  topicId,
  setTopicId,
  difficulty,
  setDifficulty,
  personality,
  setPersonality,
  side,
  setSide,
  running,
  finished,
  startDebate,
  finish,
  reset,
}: DebateSetupProps) {
  return (
    <Card className="border-border/60 bg-gradient-card p-4">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <Sparkles className="h-4 w-4 text-neon" /> Debate Setup
      </h2>

      <div className="mt-4 space-y-3 text-sm">
        <div>
          <label className="mb-1 block text-xs text-muted-foreground">Topic</label>
          <Select value={topicId} onValueChange={setTopicId} disabled={running}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {topics.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-xs text-muted-foreground">Difficulty</label>
          <Select
            value={difficulty}
            onValueChange={(v) => setDifficulty(v as Difficulty)}
            disabled={running}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["Beginner", "Intermediate", "Advanced"] as Difficulty[]).map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-xs text-muted-foreground">AI Personality</label>
          <Select
            value={personality}
            onValueChange={(v) => setPersonality(v as AIPersonality)}
            disabled={running}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["Friendly", "Strict", "Logical", "Funny"] as AIPersonality[]).map((d) => (
                <SelectItem key={d} value={d}>
                  {d} AI
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-xs text-muted-foreground">Your Side</label>
          <div className="grid grid-cols-2 gap-2">
            {(["For", "Against"] as Side[]).map((s) => (
              <Button
                key={s}
                type="button"
                variant={side === s ? "default" : "outline"}
                size="sm"
                disabled={running}
                onClick={() => setSide(s)}
              >
                {s}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          {!running && !finished && (
            <Button onClick={startDebate} className="flex-1 bg-gradient-hero shadow-glow">
              Start Debate
            </Button>
          )}
          {(running || finished) && (
            <>
              <Button onClick={finish} variant="default" className="flex-1" disabled={finished}>
                End & Score
              </Button>
              <Button onClick={reset} variant="outline" size="icon" aria-label="Reset">
                <RotateCcw className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
});
