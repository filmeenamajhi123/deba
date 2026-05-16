import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, topics } from "@/data/mockData";
import { Search, Heart, ArrowRight } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export const Route = createFileRoute("/topics")({
  head: () => ({ meta: [{ title: "Topics Library — AI Debate" }] }),
  component: TopicsPage,
});

function TopicsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [diff, setDiff] = useState<string>("All");
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>("bookmarks", []);

  const filtered = useMemo(() => {
    return topics.filter(
      (t) =>
        (cat === "All" || t.category === cat) &&
        (diff === "All" || t.difficulty === diff) &&
        (q === "" ||
          t.title.toLowerCase().includes(q.toLowerCase()) ||
          t.description.toLowerCase().includes(q.toLowerCase())),
    );
  }, [q, cat, diff]);

  return (
    <div className="mx-auto max-w-7xl p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Topics Library</h1>
        <p className="text-sm text-muted-foreground">
          {filtered.length} topics matching your filters.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search topics…"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["All", "Beginner", "Intermediate", "Advanced"].map((d) => (
            <button
              key={d}
              onClick={() => setDiff(d)}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                diff === d
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/60"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-3 py-1.5 text-xs transition ${
              cat === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:border-primary/60"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="border-dashed border-border/60 p-10 text-center text-sm text-muted-foreground">
          No topics match your search.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => {
            const saved = bookmarks.includes(t.id);
            return (
              <Card
                key={t.id}
                className="group flex flex-col border-border/60 bg-gradient-card p-5 transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex items-start justify-between gap-3">
                  <Badge variant="outline" className="text-[11px] uppercase tracking-[0.18em]">
                    {t.category}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        t.difficulty === "Beginner"
                          ? "bg-chart-2/20 text-chart-2"
                          : t.difficulty === "Intermediate"
                            ? "bg-chart-4/20 text-chart-4"
                            : "bg-chart-5/20 text-chart-5"
                      }
                    >
                      {t.difficulty}
                    </Badge>
                    <button
                      aria-label={saved ? "Remove bookmark" : "Bookmark"}
                      onClick={() =>
                        setBookmarks((b) => (saved ? b.filter((x) => x !== t.id) : [...b, t.id]))
                      }
                      className={`rounded-full border p-2 text-muted-foreground transition ${
                        saved
                          ? "border-neon bg-neon/10 text-neon"
                          : "border-border bg-card hover:border-primary/60 hover:text-primary"
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${saved ? "fill-neon" : ""}`} />
                    </button>
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-semibold leading-snug">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-6">{t.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.points.slice(0, 3).map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-secondary px-3 py-1 text-[10px] font-medium text-secondary-foreground"
                    >
                      {p}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <Button
                    asChild
                    size="sm"
                    variant="default"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Link to="/debate">
                      Start debate <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
