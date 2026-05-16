import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Flame, Brain, Mic, Clock, TrendingUp } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { achievements, leaderboard } from "@/data/mockData";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
} from "recharts";

interface DebateRecord {
  id: string;
  topic: string;
  date: number;
  scores: {
    confidence: number;
    logic: number;
    clarity: number;
    communication: number;
    creativity: number;
  };
}

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — AI Debate" }] }),
  component: Dashboard,
});

function Dashboard() {
  const [history] = useLocalStorage<DebateRecord[]>("debate-history", []);

  const stats = useMemo(() => {
    if (!history.length) return null;
    const avg = (k: keyof DebateRecord["scores"]) =>
      Math.round(history.reduce((s, r) => s + r.scores[k], 0) / history.length);
    const radar = [
      { k: "Confidence", v: avg("confidence") },
      { k: "Logic", v: avg("logic") },
      { k: "Clarity", v: avg("clarity") },
      { k: "Communication", v: avg("communication") },
      { k: "Creativity", v: avg("creativity") },
    ];
    const trend = [...history]
      .slice(0, 10)
      .reverse()
      .map((r, i) => ({
        name: `D${i + 1}`,
        score: Math.round(
          (r.scores.confidence +
            r.scores.logic +
            r.scores.clarity +
            r.scores.communication +
            r.scores.creativity) /
            5,
        ),
      }));
    const sorted = [...radar].sort((a, b) => b.v - a.v);
    return { radar, trend, strongest: sorted[0], weakest: sorted[sorted.length - 1] };
  }, [history]);

  const totalDebates = history.length;
  const avgScore = stats
    ? Math.round(stats.radar.reduce((s, r) => s + r.v, 0) / stats.radar.length)
    : 0;
  const streak = Math.min(7, Math.max(1, Math.floor(totalDebates / 2) || 1));

  const tiles = [
    { label: "Total Debates", value: totalDebates, icon: Trophy, color: "text-primary" },
    { label: "Average Score", value: avgScore || "—", icon: TrendingUp, color: "text-neon" },
    { label: "Streak", value: `${streak}d`, icon: Flame, color: "text-chart-5" },
    { label: "Time Spent", value: `${totalDebates * 6}m`, icon: Clock, color: "text-chart-3" },
  ];

  return (
    <div className="mx-auto max-w-7xl p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Your Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Track your debate growth and unlock new heights.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Card key={t.label} className="border-border/60 bg-gradient-card p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wide text-muted-foreground">
                {t.label}
              </span>
              <t.icon className={`h-4 w-4 ${t.color}`} />
            </div>
            <div className="mt-2 text-2xl font-bold">{t.value}</div>
          </Card>
        ))}
      </div>

      {!history.length ? (
        <Card className="mt-6 border-dashed border-border/60 bg-card p-10 text-center">
          <Brain className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-3 text-lg font-semibold">No debates yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Step into the arena to populate your dashboard.
          </p>
        </Card>
      ) : (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="border-border/60 p-4">
            <h3 className="mb-3 text-sm font-semibold">Skill Profile</h3>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={stats!.radar}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis
                  dataKey="k"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <PolarRadiusAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
                <Radar
                  dataKey="v"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="border-border/60 p-4">
            <h3 className="mb-3 text-sm font-semibold">Score Trend</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={stats!.trend}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--neon)"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="border-border/60 p-4 lg:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Skill Breakdown</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats!.radar}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="k" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="v" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="border-border/60 bg-gradient-card p-4 lg:col-span-2">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Trophy className="h-4 w-4 text-neon" /> Achievements
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {achievements.map((a) => (
              <div
                key={a.id}
                className="flex items-center gap-3 rounded-lg border border-border/60 bg-background/40 p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary">
                  {a.icon === "Trophy" && <Trophy className="h-5 w-5" />}
                  {a.icon === "Flame" && <Flame className="h-5 w-5" />}
                  {a.icon === "Brain" && <Brain className="h-5 w-5" />}
                  {a.icon === "Mic" && <Mic className="h-5 w-5" />}
                </div>
                <div>
                  <div className="text-sm font-semibold">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-border/60 p-4">
          <h3 className="mb-3 text-sm font-semibold">Leaderboard</h3>
          <ul className="space-y-2 text-sm">
            {leaderboard.map((u, i) => (
              <li
                key={u.name}
                className={`flex items-center justify-between rounded-md px-2 py-1.5 ${u.name === "You" ? "bg-primary/15" : ""}`}
              >
                <span className="flex items-center gap-2">
                  <Badge variant="outline" className="w-7 justify-center">
                    {i + 1}
                  </Badge>
                  <span className={u.name === "You" ? "font-semibold text-primary" : ""}>
                    {u.name}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">
                  L{u.level} · {u.xp} XP
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {history.length > 0 && (
        <Card className="mt-6 border-border/60 p-4">
          <h3 className="mb-3 text-sm font-semibold">Recent Debates</h3>
          <ul className="divide-y divide-border/60 text-sm">
            {history.slice(0, 6).map((r) => (
              <li key={r.id} className="flex items-center justify-between py-2">
                <span className="truncate pr-2">{r.topic}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {new Date(r.date).toLocaleDateString()} · avg{" "}
                  {Math.round(
                    (r.scores.confidence +
                      r.scores.logic +
                      r.scores.clarity +
                      r.scores.communication +
                      r.scores.creativity) /
                      5,
                  )}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
