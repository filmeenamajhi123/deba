import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { coachLessons } from "@/data/mockData";
import {
  Layers,
  Shield,
  Mic,
  Brain,
  Zap,
  Frame,
  GraduationCap,
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Languages,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const iconMap = { Layers, Shield, Mic, Brain, Zap, Frame } as const;

function getLessonProgress(lessonId: string) {
  const lessonIndex = coachLessons.findIndex((lesson) => lesson.id === lessonId);
  return Math.round(((lessonIndex + 1) / coachLessons.length) * 100);
}

export const Route = createFileRoute("/coach")({
  head: () => ({ meta: [{ title: "AI Coach — AI Debate" }] }),
  component: CoachPage,
});

function CoachPage() {
  const [selectedLesson, setSelectedLesson] = useState<(typeof coachLessons)[number] | null>(null);

  return (
    <div className="mx-auto max-w-6xl p-4 lg:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero shadow-glow">
          <GraduationCap className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">AI Debate Coach</h1>
          <p className="text-sm text-muted-foreground">
            Bite-sized lessons that compound into mastery.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {coachLessons.map((l) => {
          const Icon = iconMap[l.icon as keyof typeof iconMap] ?? Brain;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setSelectedLesson(l)}
              className="group flex min-h-56 flex-col rounded-lg border border-border/60 bg-gradient-card p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">{l.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{l.body}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="w-fit">
                  5 min lesson
                </Badge>
                <Badge variant="secondary" className="w-fit gap-1">
                  <Languages className="h-3 w-3" /> English + Hindi
                </Badge>
              </div>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary">
                Open lesson{" "}
                <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </button>
          );
        })}
      </div>

      <Dialog
        open={Boolean(selectedLesson)}
        onOpenChange={(open) => !open && setSelectedLesson(null)}
      >
        {selectedLesson && (
          <DialogContent className="max-h-[94vh] overflow-y-auto p-0 sm:max-w-6xl">
            <div className="grid min-h-[78vh] lg:grid-cols-[300px_1fr]">
              <aside className="border-b border-border/60 bg-muted/30 p-5 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-primary-foreground">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-bold">AI Debate Coach</h2>
                    <p className="text-xs text-muted-foreground">{coachLessons.length} lessons</p>
                  </div>
                </div>

                <div className="mt-5 border-t border-border/60 pt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold">{getLessonProgress(selectedLesson.id)}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-primary/15">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${getLessonProgress(selectedLesson.id)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {coachLessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setSelectedLesson(lesson)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                        lesson.id === selectedLesson.id
                          ? "bg-primary/15 font-semibold text-primary"
                          : "hover:bg-muted"
                      }`}
                    >
                      <span className="w-5 text-right text-muted-foreground">{index + 1}.</span>
                      <span>{lesson.title}</span>
                    </button>
                  ))}
                </div>
              </aside>

              <main className="p-5 lg:p-8">
                <DialogHeader>
                  <DialogTitle className="flex flex-wrap items-center gap-2 text-2xl">
                    {selectedLesson.title}
                    <Badge variant="outline">5 min</Badge>
                  </DialogTitle>
                  <DialogDescription>{selectedLesson.objective}</DialogDescription>
                </DialogHeader>

                <div className="mt-5 rounded-xl bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-100">
                  <div>Claim: one clear position</div>
                  <div>Reason: why the claim is true</div>
                  <div>Evidence: example, fact, or comparison</div>
                  <div>Impact: why it matters</div>
                </div>

                <Tabs defaultValue="english" className="mt-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm uppercase tracking-wide text-muted-foreground">
                      <PlayCircle className="h-4 w-4 text-primary" /> Video lesson
                    </div>
                    <TabsList>
                      <TabsTrigger value="english">English</TabsTrigger>
                      <TabsTrigger value="hindi">हिन्दी</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="english">
                    <LessonVideo
                      title={selectedLesson.video.english.title}
                      script={selectedLesson.video.english.script}
                      videoId={selectedLesson.video.english.videoId}
                    />
                  </TabsContent>
                  <TabsContent value="hindi">
                    <LessonVideo
                      title={selectedLesson.video.hindi.title}
                      script={selectedLesson.video.hindi.script}
                      videoId={selectedLesson.video.hindi.videoId}
                    />
                  </TabsContent>
                </Tabs>

                <div className="mt-5 grid gap-4 md:grid-cols-[1fr_260px]">
                  <div className="rounded-lg border border-border/60 p-4">
                    <h3 className="text-sm font-semibold">Follow these steps</h3>
                    <ol className="mt-3 space-y-3">
                      {selectedLesson.steps.map((step, index) => (
                        <li key={step} className="flex gap-3 text-sm">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                            {index + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-primary" /> Practice drill
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground">{selectedLesson.drill}</p>
                    <Button asChild className="mt-4 w-full">
                      <Link to="/practice">Try it now</Link>
                    </Button>
                  </div>
                </div>
              </main>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <Card className="mt-8 border-border/60 bg-gradient-hero p-8 text-primary-foreground">
        <h2 className="text-2xl font-bold">Apply what you learned</h2>
        <p className="mt-2 max-w-xl opacity-90">
          The fastest way to internalize coaching is to use it immediately. Pick a topic and try one
          technique per round.
        </p>
        <Button asChild className="mt-4" variant="secondary">
          <Link to="/practice">
            Practice now <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </Card>
    </div>
  );
}

function LessonVideo({
  title,
  script,
  videoId,
}: {
  title: string;
  script: string;
  videoId: string;
}) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  function playGuidance() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = title.toLowerCase().includes("hindi") ? "hi-IN" : "en-US";
    utterance.rate = 0.9;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  }

  function stopGuidance() {
    window.speechSynthesis?.cancel();
    setPlaying(false);
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border/60 bg-card">
      <div className="aspect-video bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold">{title}</h4>
            <p className="text-xs text-muted-foreground">YouTube lesson with app guidance below</p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={playing ? "outline" : "default"}
              onClick={playing ? stopGuidance : playGuidance}
            >
              <PlayCircle className="mr-2 h-4 w-4" />
              {playing ? "Stop" : "Play guide"}
            </Button>
            <Button asChild size="sm" variant="outline">
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                YouTube
              </a>
            </Button>
          </div>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{script}</p>
      </div>
    </div>
  );
}
