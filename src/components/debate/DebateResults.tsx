import { type ReactNode, memo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
} from "recharts";
import { Bot, Trophy, User, Volume2, VolumeX, Download } from "lucide-react";
import { scoreArgument, isMeaningfulArgument } from "@/data/mockData";

export const DebateResults = memo(function DebateResults({
  scores,
  scoredText,
  feedbackText,
  speaking,
  onSpeakFeedback,
  onDownloadTranscript,
}: {
  scores: ReturnType<typeof scoreArgument>;
  scoredText: string;
  feedbackText: string;
  speaking: boolean;
  onSpeakFeedback: () => void;
  onDownloadTranscript: () => void;
}) {
  const validArgument = isMeaningfulArgument(scoredText);
  const userSkills = getResultSkills(scores);
  const aiSkills = getAiSkills(userSkills, validArgument);
  const userTotal = sumSkills(userSkills);
  const aiTotal = sumSkills(aiSkills);
  const shareData = [
    { name: "You", value: userTotal, fill: "#bf8cff" },
    { name: "AI", value: aiTotal, fill: "#22c7dd" },
  ];
  const comparisonData = userSkills.map((skill, index) => ({
    skill: skill.label,
    You: skill.value,
    AI: aiSkills[index].value,
  }));
  const roundImpactData = [1, 2, 3, 4].map((roundIndex) => ({
    round: `R${roundIndex}`,
    You: clampResult(userSkills[(roundIndex - 1) % userSkills.length].value - 18 + roundIndex * 4),
    AI: clampResult(aiSkills[(roundIndex - 1) % aiSkills.length].value - 10 + roundIndex * 3),
  }));

  return (
    <div className="animate-slide-up space-y-5">
      <div className="grid gap-5 xl:grid-cols-2">
        <ResultScoreCard
          title="You"
          icon={<User className="h-5 w-5" />}
          total={userTotal}
          skills={userSkills}
          accent="#bf8cff"
          glow="shadow-[0_0_34px_rgba(191,140,255,0.25)]"
        />
        <ResultScoreCard
          title="AI Opponent"
          icon={<Bot className="h-5 w-5" />}
          total={aiTotal}
          skills={aiSkills}
          accent="#22c7dd"
          glow="shadow-[0_0_34px_rgba(34,199,221,0.28)]"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="border-border/60 bg-card/90 p-5">
          <h3 className="text-lg font-bold">Skill comparison</h3>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={comparisonData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  dataKey="You"
                  stroke="#bf8cff"
                  fill="#bf8cff"
                  fillOpacity={0.32}
                  strokeWidth={2}
                />
                <Radar
                  dataKey="AI"
                  stroke="#22c7dd"
                  fill="#22c7dd"
                  fillOpacity={0.26}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <ResultLegend />
        </Card>

        <Card className="border-border/60 bg-card/90 p-5">
          <h3 className="text-lg font-bold">Total share</h3>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={shareData}
                  dataKey="value"
                  innerRadius="48%"
                  outerRadius="74%"
                  paddingAngle={4}
                  stroke="var(--card)"
                  strokeWidth={5}
                >
                  {shareData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ResultLegend />
        </Card>

        <Card className="border-border/60 bg-card/90 p-5">
          <h3 className="text-lg font-bold">Round impact</h3>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roundImpactData} barGap={10}>
                <XAxis dataKey="round" tickLine={false} axisLine={{ stroke: "var(--border)" }} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={{ stroke: "var(--border)" }} />
                <Bar dataKey="You" fill="#bf8cff" radius={[8, 8, 0, 0]} />
                <Bar dataKey="AI" fill="#22c7dd" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="border-border/60 bg-gradient-card p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Trophy className="h-5 w-5 text-neon" /> AI Feedback
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{feedbackText}</p>
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onDownloadTranscript}>
              <Download className="mr-2 h-4 w-4" />
              Download Transcript
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={onSpeakFeedback}>
              {speaking ? (
                <VolumeX className="mr-2 h-4 w-4" />
              ) : (
                <Volume2 className="mr-2 h-4 w-4" />
              )}
              {speaking ? "Stop" : "Play feedback"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
});

function ResultScoreCard({
  title,
  icon,
  total,
  skills,
  accent,
  glow,
}: {
  title: string;
  icon: ReactNode;
  total: number;
  skills: ResultSkill[];
  accent: string;
  glow: string;
}) {
  return (
    <Card className={`border-border/60 bg-card/90 p-6 ${glow}`}>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full text-primary-foreground"
            style={{ backgroundColor: accent }}
          >
            {icon}
          </div>
          <h3 className="text-xl font-bold">{title}</h3>
        </div>
        <span className="text-3xl font-black tracking-wide">{total}</span>
      </div>

      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.label}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span>{skill.label}</span>
              <span className="text-muted-foreground">{skill.value}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full"
                style={{ width: `${skill.value}%`, backgroundColor: accent }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ResultLegend() {
  return (
    <div className="flex items-center justify-center gap-4 text-sm">
      <span className="flex items-center gap-2 text-[#bf8cff]">
        <span className="h-3 w-3 rounded-sm bg-[#bf8cff]" /> You
      </span>
      <span className="flex items-center gap-2 text-[#22c7dd]">
        <span className="h-3 w-3 rounded-sm bg-[#22c7dd]" /> AI
      </span>
    </div>
  );
}

type ResultSkill = { label: string; value: number };

function getResultSkills(scores: ReturnType<typeof scoreArgument>): ResultSkill[] {
  return [
    { label: "Logic", value: scores.logic },
    { label: "Communication", value: scores.communication },
    { label: "Confidence", value: scores.confidence },
    { label: "Persuasion", value: Math.round((scores.clarity + scores.creativity) / 2) },
  ];
}

function getAiSkills(userSkills: ResultSkill[], validArgument: boolean): ResultSkill[] {
  return userSkills.map((skill, index) => ({
    label: skill.label,
    value: validArgument ? clampResult(skill.value + 8 + index * 3) : clampResult(74 + index * 4),
  }));
}

function sumSkills(skills: ResultSkill[]) {
  return skills.reduce((total, skill) => total + skill.value, 0);
}

function clampResult(value: number) {
  return Math.max(0, Math.min(99, Math.round(value)));
}
