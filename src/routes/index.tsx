import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Brain,
  Swords,
  Sparkles,
  Mic,
  Trophy,
  Zap,
  ArrowRight,
  MessageSquare,
  BarChart3,
  Bot,
} from "lucide-react";
import { categories, testimonials } from "@/data/mockData";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Debate — Learn Critical Thinking with AI" },
      {
        name: "description",
        content:
          "AI-powered debate practice for students. Build arguments, sharpen logic, master public speaking.",
      },
    ],
  }),
  component: Index,
});

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <span>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

const features = [
  {
    icon: Bot,
    title: "AI Opponents",
    desc: "Friendly, strict, logical, or funny — pick your sparring partner.",
  },
  {
    icon: BarChart3,
    title: "Instant Feedback",
    desc: "Score on logic, clarity, confidence, communication, creativity.",
  },
  {
    icon: MessageSquare,
    title: "Real Debate Format",
    desc: "Rounds, timer, rebuttals — feels like a real tournament.",
  },
  {
    icon: Trophy,
    title: "Gamified Growth",
    desc: "XP, streaks, badges, and leaderboards keep you coming back.",
  },
  {
    icon: Mic,
    title: "Public Speaking Coach",
    desc: "Bite-sized lessons on framing, rebuttals, and delivery.",
  },
  {
    icon: Zap,
    title: "Practice Mode",
    desc: "Solo drills with suggested phrases and instant rewrites.",
  },
];

const faqs = [
  {
    q: "Do I need an account?",
    a: "No — everything runs in your browser with local storage. Your progress stays private.",
  },
  {
    q: "Is this useful for interviews?",
    a: "Absolutely. Structured debates train the same muscles: clarity, evidence, calm under pressure.",
  },
  {
    q: "Can I pick the AI's personality?",
    a: "Yes — choose Friendly, Strict, Logical, or Funny to match your mood.",
  },
  {
    q: "Will it work on my phone?",
    a: "Fully responsive. Practice on the bus, debate on the couch.",
  },
];

function Index() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-hero opacity-20 animate-gradient"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center animate-slide-up">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 glass px-3 py-1 text-xs">
              <Sparkles className="h-3 w-3 text-neon" />
              <span className="text-muted-foreground">AI-powered debate, built for students</span>
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
              Sharpen your mind. <span className="text-gradient">Out-argue the AI.</span>
            </h1>
            <p className="mt-5 text-balance text-lg text-muted-foreground">
              Practice structured debates with AI opponents, get instant feedback on your reasoning,
              and master the art of critical thinking — one round at a time.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-gradient-hero shadow-glow hover:opacity-90">
                <Link to="/debate">
                  <Swords className="mr-2 h-4 w-4" /> Enter the Arena
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/topics">
                  Browse Topics <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-4 text-center">
              {[
                { label: "Active Students", value: 18420, suffix: "+" },
                { label: "Debates Held", value: 92340, suffix: "" },
                { label: "Topics", value: 120, suffix: "+" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-gradient-card p-4 glass">
                  <div className="text-2xl font-bold text-gradient sm:text-3xl">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold">Everything you need to debate better</h2>
          <p className="mt-2 text-muted-foreground">
            Built for students, interviewers, and lifelong learners.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card
              key={f.title}
              className="group relative overflow-hidden border-border/60 bg-gradient-card p-6 transition-all hover:-translate-y-1 hover:shadow-glow"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold">Debate Categories</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              to="/topics"
              className="rounded-full border border-border bg-card px-4 py-2 text-sm transition hover:border-primary hover:bg-primary/10 hover:text-primary"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Students love it</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="bg-gradient-card border-border/60 p-6">
              <p className="text-sm leading-relaxed">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-hero text-sm font-bold text-primary-foreground">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16">
        <h2 className="mb-6 text-center text-3xl font-bold">Frequently asked</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-20">
        <Card className="relative overflow-hidden border-border/60 bg-gradient-hero p-10 text-center text-primary-foreground shadow-glow">
          <Brain className="absolute -right-6 -top-6 h-32 w-32 opacity-20" />
          <h2 className="text-3xl font-bold">Ready for your first round?</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-90">
            Pick a topic, choose your AI opponent, and step into the arena. No signup. No friction.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-6">
            <Link to="/debate">
              Start debating <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </Card>
      </section>

      <footer className="border-t border-border/60 px-4 py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AI Debate · Built for students who think out loud.
      </footer>
    </div>
  );
}
