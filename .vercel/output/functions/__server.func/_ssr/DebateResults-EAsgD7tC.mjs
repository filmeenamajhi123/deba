import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { i as isMeaningfulArgument, C as Card } from "./mockData-BGEOXiS6.mjs";
import { B as Button } from "./router-Bxl5rGVa.mjs";
import "../_libs/sonner.mjs";
import { U as User, b as Bot, I as Trophy, D as Download, J as VolumeX, V as Volume2 } from "../_libs/lucide-react.mjs";
import { i as ResponsiveContainer, h as RadarChart, f as PolarGrid, e as PolarAngleAxis, g as PolarRadiusAxis, R as Radar, d as PieChart, P as Pie, b as Cell, a as BarChart, X as XAxis, Y as YAxis, B as Bar } from "../_libs/recharts.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-separator.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/radix-ui__react-tooltip.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/lodash.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const DebateResults = reactExports.memo(function DebateResults2({
  scores,
  scoredText,
  feedbackText,
  speaking,
  onSpeakFeedback,
  onDownloadTranscript
}) {
  const validArgument = isMeaningfulArgument(scoredText);
  const userSkills = getResultSkills(scores);
  const aiSkills = getAiSkills(userSkills, validArgument);
  const userTotal = sumSkills(userSkills);
  const aiTotal = sumSkills(aiSkills);
  const shareData = [
    { name: "You", value: userTotal, fill: "#bf8cff" },
    { name: "AI", value: aiTotal, fill: "#22c7dd" }
  ];
  const comparisonData = userSkills.map((skill, index) => ({
    skill: skill.label,
    You: skill.value,
    AI: aiSkills[index].value
  }));
  const roundImpactData = [1, 2, 3, 4].map((roundIndex) => ({
    round: `R${roundIndex}`,
    You: clampResult(userSkills[(roundIndex - 1) % userSkills.length].value - 18 + roundIndex * 4),
    AI: clampResult(aiSkills[(roundIndex - 1) % aiSkills.length].value - 10 + roundIndex * 3)
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-slide-up space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 xl:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultScoreCard,
        {
          title: "You",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }),
          total: userTotal,
          skills: userSkills,
          accent: "#bf8cff",
          glow: "shadow-[0_0_34px_rgba(191,140,255,0.25)]"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultScoreCard,
        {
          title: "AI Opponent",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "h-5 w-5" }),
          total: aiTotal,
          skills: aiSkills,
          accent: "#22c7dd",
          glow: "shadow-[0_0_34px_rgba(34,199,221,0.28)]"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 xl:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-card/90 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold", children: "Skill comparison" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(RadarChart, { data: comparisonData, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarGrid, { stroke: "var(--border)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PolarAngleAxis,
            {
              dataKey: "skill",
              tick: { fontSize: 12, fill: "var(--muted-foreground)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarRadiusAxis, { domain: [0, 100], tick: false, axisLine: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Radar,
            {
              dataKey: "You",
              stroke: "#bf8cff",
              fill: "#bf8cff",
              fillOpacity: 0.32,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Radar,
            {
              dataKey: "AI",
              stroke: "#22c7dd",
              fill: "#22c7dd",
              fillOpacity: 0.26,
              strokeWidth: 2
            }
          )
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResultLegend, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-card/90 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold", children: "Total share" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PieChart, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Pie,
          {
            data: shareData,
            dataKey: "value",
            innerRadius: "48%",
            outerRadius: "74%",
            paddingAngle: 4,
            stroke: "var(--card)",
            strokeWidth: 5,
            children: shareData.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: entry.fill }, entry.name))
          }
        ) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResultLegend, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-card/90 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold", children: "Round impact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: roundImpactData, barGap: 10, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "round", tickLine: false, axisLine: { stroke: "var(--border)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 100], tickLine: false, axisLine: { stroke: "var(--border)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "You", fill: "#bf8cff", radius: [8, 8, 0, 0] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "AI", fill: "#22c7dd", radius: [8, 8, 0, 0] })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border/60 bg-gradient-card p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "flex items-center gap-2 text-lg font-bold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-5 w-5 text-neon" }),
          " AI Feedback"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: feedbackText })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: onDownloadTranscript, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "mr-2 h-4 w-4" }),
          "Download Transcript"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: onSpeakFeedback, children: [
          speaking ? /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "mr-2 h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "mr-2 h-4 w-4" }),
          speaking ? "Stop" : "Play feedback"
        ] })
      ] })
    ] }) })
  ] });
});
function ResultScoreCard({
  title,
  icon,
  total,
  skills,
  accent,
  glow
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: `border-border/60 bg-card/90 p-6 ${glow}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex h-10 w-10 items-center justify-center rounded-full text-primary-foreground",
            style: { backgroundColor: accent },
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold", children: title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-black tracking-wide", children: total })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: skills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-center justify-between text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: skill.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: skill.value })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full",
          style: { width: `${skill.value}%`, backgroundColor: accent }
        }
      ) })
    ] }, skill.label)) })
  ] });
}
function ResultLegend() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-[#bf8cff]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3 w-3 rounded-sm bg-[#bf8cff]" }),
      " You"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-[#22c7dd]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3 w-3 rounded-sm bg-[#22c7dd]" }),
      " AI"
    ] })
  ] });
}
function getResultSkills(scores) {
  return [
    { label: "Logic", value: scores.logic },
    { label: "Communication", value: scores.communication },
    { label: "Confidence", value: scores.confidence },
    { label: "Persuasion", value: Math.round((scores.clarity + scores.creativity) / 2) }
  ];
}
function getAiSkills(userSkills, validArgument) {
  return userSkills.map((skill, index) => ({
    label: skill.label,
    value: validArgument ? clampResult(skill.value + 8 + index * 3) : clampResult(74 + index * 4)
  }));
}
function sumSkills(skills) {
  return skills.reduce((total, skill) => total + skill.value, 0);
}
function clampResult(value) {
  return Math.max(0, Math.min(99, Math.round(value)));
}
export {
  DebateResults
};
