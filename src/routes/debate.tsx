import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, useCallback, lazy, Suspense } from "react";
import {
  topics,
  generateAIResponse,
  getFeedbackText,
  scoreArgument,
  type AIPersonality,
  type Difficulty,
  type Side,
} from "@/data/mockData";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { toast } from "sonner";
import { TopicBrief } from "@/components/debate/TopicBrief";

import { DebateSetup } from "@/components/debate/DebateSetup";
import { DebateArena, type Msg } from "@/components/debate/DebateArena";

const DebateResults = lazy(() =>
  import("@/components/debate/DebateResults").then((m) => ({ default: m.DebateResults })),
);

export const Route = createFileRoute("/debate")({
  head: () => ({ meta: [{ title: "Debate Arena — AI Debate" }] }),
  component: DebatePage,
});

interface DebateRecord {
  id: string;
  topic: string;
  date: number;
  scores: ReturnType<typeof scoreArgument>;
}

function DebatePage() {
  const [topicId, setTopicId] = useState(topics[0].id);
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [personality, setPersonality] = useState<AIPersonality>("Logical");
  const [side, setSide] = useState<Side>("For");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [round, setRound] = useState(1);
  const [seconds, setSeconds] = useState(180);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [scores, setScores] = useState<ReturnType<typeof scoreArgument> | null>(null);
  const [scoredText, setScoredText] = useState("");
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [, setHistory] = useLocalStorage<DebateRecord[]>("debate-history", []);
  const responseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debateRunRef = useRef(0);

  const topic = useMemo(() => topics.find((t) => t.id === topicId)!, [topicId]);

  const clearPendingAIResponse = useCallback(() => {
    if (responseTimeoutRef.current) {
      clearTimeout(responseTimeoutRef.current);
      responseTimeoutRef.current = null;
    }
  }, []);

  const speak = useCallback(
    (text: string, id: string) => {
      if (!("speechSynthesis" in window)) return;
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [speakingId],
  );

  const finish = useCallback(() => {
    clearPendingAIResponse();
    debateRunRef.current += 1;
    const userText = messages
      .filter((m) => m.role === "user")
      .map((m) => m.text)
      .join(" ");
    const s = scoreArgument(userText || "no argument");
    setScores(s);
    setScoredText(userText);
    setFinished(true);
    setRunning(false);
    setTyping(false);
    setPaused(false);
    window.speechSynthesis?.cancel();
    setSpeakingId(null);
    setHistory((h) =>
      [{ id: crypto.randomUUID(), topic: topic.title, date: Date.now(), scores: s }, ...h].slice(
        0,
        50,
      ),
    );
    toast.success("Debate complete! Feedback ready.");
  }, [clearPendingAIResponse, messages, topic.title, setHistory]);

  useEffect(() => {
    if (!running || finished || paused) return;
    if (seconds <= 0) {
      setRunning(false);
      finish();
      return;
    }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [running, seconds, finished, paused, finish]);

  useEffect(() => {
    return () => {
      clearPendingAIResponse();
      window.speechSynthesis?.cancel();
    };
  }, [clearPendingAIResponse]);

  const startDebate = useCallback(() => {
    clearPendingAIResponse();
    debateRunRef.current += 1;
    setMessages([
      {
        id: crypto.randomUUID(),
        role: "ai",
        text: `Welcome! Today's topic: "${topic.title}". You're arguing ${side}, I'm arguing ${side === "For" ? "Against" : "For"}. Difficulty: ${difficulty}. Make your opening statement.`,
        ts: Date.now(),
      },
    ]);
    setRound(1);
    setSeconds(180);
    setRunning(true);
    setFinished(false);
    setScores(null);
    setScoredText("");
    setPaused(false);
    window.speechSynthesis?.cancel();
    setSpeakingId(null);
  }, [clearPendingAIResponse, topic.title, side, difficulty]);

  const send = useCallback(() => {
    if (!input.trim() || !running || finished || paused || typing) return;
    const userMsg: Msg = {
      id: crypto.randomUUID(),
      role: "user",
      text: input.trim(),
      ts: Date.now(),
    };
    setMessages((m) => [...m, userMsg]);
    const text = input.trim();
    setInput("");
    setTyping(true);
    const delay = 700 + Math.random() * 1200;
    const runId = debateRunRef.current;
    responseTimeoutRef.current = setTimeout(() => {
      responseTimeoutRef.current = null;
      if (runId !== debateRunRef.current) return;
      const ai = generateAIResponse({ personality, side, userMessage: text, topic: topic.title });
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "ai", text: ai, ts: Date.now() }]);
      setTyping(false);
      setRound((r) => r + 1);
    }, delay);
  }, [input, running, finished, paused, typing, personality, side, topic.title]);

  const reset = useCallback(() => {
    clearPendingAIResponse();
    debateRunRef.current += 1;
    setMessages([]);
    setRound(1);
    setSeconds(180);
    setRunning(false);
    setFinished(false);
    setScores(null);
    setScoredText("");
    setPaused(false);
    setTyping(false);
    window.speechSynthesis?.cancel();
    setSpeakingId(null);
  }, [clearPendingAIResponse]);

  const handleTogglePause = useCallback(() => {
    setPaused((p) => !p);
  }, []);

  const handleDownloadTranscript = useCallback(() => {
    const text = messages
      .map((m) => `[${m.role.toUpperCase()}] - ${new Date(m.ts).toLocaleTimeString()}\n${m.text}\n`)
      .join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `debate-transcript-${topic.title.toLowerCase().replace(/\\s+/g, "-")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [messages, topic.title]);

  const mins = Math.floor(seconds / 60);
  const secs = (seconds % 60).toString().padStart(2, "0");
  const feedbackText = scores ? getFeedbackText(scores, scoredText) : "";

  return (
    <div className="mx-auto max-w-7xl p-4 lg:p-6">
      <div className="grid items-stretch gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
        {/* Setup panel */}
        <div className="space-y-4 xl:sticky xl:top-20 xl:self-start">
          <DebateSetup
            topicId={topicId}
            setTopicId={setTopicId}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            personality={personality}
            setPersonality={setPersonality}
            side={side}
            setSide={setSide}
            running={running}
            finished={finished}
            startDebate={startDebate}
            finish={finish}
            reset={reset}
          />

          <TopicBrief topic={topic} side={side} />
        </div>

        {/* Arena */}
        <DebateArena
          topic={topic}
          difficulty={difficulty}
          personality={personality}
          messages={messages}
          input={input}
          setInput={setInput}
          typing={typing}
          round={round}
          seconds={seconds}
          running={running}
          finished={finished}
          paused={paused}
          onSend={send}
          speakingId={speakingId}
          onSpeak={speak}
          onTogglePause={handleTogglePause}
        />
      </div>

      {scores && (
        <div className="mt-4">
          <Suspense
            fallback={
              <div className="h-64 animate-pulse rounded-xl bg-card border border-border/60" />
            }
          >
            <DebateResults
              scores={scores}
              scoredText={scoredText}
              feedbackText={feedbackText}
              speaking={speakingId === "feedback"}
              onSpeakFeedback={() => speak(feedbackText, "feedback")}
              onDownloadTranscript={handleDownloadTranscript}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
