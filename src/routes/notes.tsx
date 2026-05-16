import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Trash2, NotebookPen, Bookmark } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { topics } from "@/data/mockData";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/notes")({
  head: () => ({ meta: [{ title: "Notes & Bookmarks — AI Debate" }] }),
  component: NotesPage,
});

interface Note {
  id: string;
  title: string;
  body: string;
  date: number;
}

function NotesPage() {
  const [notes, setNotes] = useLocalStorage<Note[]>("notes", []);
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>("bookmarks", []);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const saved = topics.filter((t) => bookmarks.includes(t.id));

  function add() {
    if (!title.trim() && !body.trim()) return;
    setNotes((n) => [
      {
        id: crypto.randomUUID(),
        title: title.trim() || "Untitled",
        body: body.trim(),
        date: Date.now(),
      },
      ...n,
    ]);
    setTitle("");
    setBody("");
  }

  return (
    <div className="mx-auto max-w-6xl p-4 lg:p-6">
      <div className="mb-6 flex items-center gap-3">
        <NotebookPen className="h-7 w-7 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Notes & Bookmarks</h1>
          <p className="text-sm text-muted-foreground">
            Capture strong arguments and saved topics.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card className="border-border/60 bg-gradient-card p-4">
            <h3 className="mb-2 text-sm font-semibold">New note</h3>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <Textarea
              className="mt-2"
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Your argument, evidence, or insight…"
            />
            <div className="mt-2 flex justify-end">
              <Button onClick={add}>Save note</Button>
            </div>
          </Card>

          {notes.length === 0 ? (
            <Card className="border-dashed border-border/60 p-10 text-center text-sm text-muted-foreground">
              No notes yet. Capture your first insight above.
            </Card>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {notes.map((n) => (
                <Card key={n.id} className="border-border/60 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold">{n.title}</h4>
                    <button
                      aria-label="Delete"
                      onClick={() => setNotes((all) => all.filter((x) => x.id !== n.id))}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{n.body}</p>
                  <div className="mt-3 text-[10px] text-muted-foreground">
                    {new Date(n.date).toLocaleString()}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <Card className="h-fit border-border/60 p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Bookmark className="h-4 w-4 text-neon" /> Bookmarked Topics
          </h3>
          {saved.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Bookmark topics from the library to find them here.
            </p>
          ) : (
            <ul className="space-y-2">
              {saved.map((t) => (
                <li key={t.id} className="rounded-md border border-border/60 p-3">
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <Badge variant="outline">{t.category}</Badge>
                    <Button asChild size="sm" variant="ghost">
                      <Link to="/debate">Debate</Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
