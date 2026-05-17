import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { C as Card, a as achievements, l as leaderboard } from "./mockData-BGEOXiS6.mjs";
import { B as Badge } from "./badge-ydnN-x6W.mjs";
import { u as useLocalStorage } from "./useLocalStorage-D_RdTxIs.mjs";
import "../_libs/sonner.mjs";
import { I as Trophy, z as TrendingUp, F as Flame, i as Clock, c as Brain, p as Mic } from "../_libs/lucide-react.mjs";
import { i as ResponsiveContainer, h as RadarChart, f as PolarGrid, e as PolarAngleAxis, g as PolarRadiusAxis, R as Radar, c as LineChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, L as Line, a as BarChart, B as Bar } from "../_libs/recharts.mjs";
import "./router-Bxl5rGVa.mjs";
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
function Dashboard() {
  const [history] = useLocalStorage("debate-history", []);
  const stats = reactExports.useMemo(() => {
    if (!history.length) return null;
    const avg = (k) => Math.round(history.reduce((s, r) => s + r.scores[k], 0) / history.length);
    const radar = [{
      k: "Confidence",
      v: avg("confidence")
    }, {
      k: "Logic",
      v: avg("logic")
    }, {
      k: "Clarity",
      v: avg("clarity")
    }, {
      k: "Communication",
      v: avg("communication")
    }, {
      k: "Creativity",
      v: avg("creativity")
    }];
    const trend = [...history].slice(0, 10).reverse().map((r, i) => ({
      name: `D${i + 1}`,
      score: Math.round((r.scores.confidence + r.scores.logic + r.scores.clarity + r.scores.communication + r.scores.creativity) / 5)
    }));
    const sorted = [...radar].sort((a, b) => b.v - a.v);
    return {
      radar,
      trend,
      strongest: sorted[0],
      weakest: sorted[sorted.length - 1]
    };
  }, [history]);
  const totalDebates = history.length;
  const avgScore = stats ? Math.round(stats.radar.reduce((s, r) => s + r.v, 0) / stats.radar.length) : 0;
  const streak = Math.min(7, Math.max(1, Math.floor(totalDebates / 2) || 1));
  const tiles = [{
    label: "Total Debates",
    value: totalDebates,
    icon: Trophy,
    color: "text-primary"
  }, {
    label: "Average Score",
    value: avgScore || "—",
    icon: TrendingUp,
    color: "text-neon"
  }, {
    label: "Streak",
    value: `${streak}d`,
    icon: Flame,
    color: "text-chart-5"
  }, {
    label: "Time Spent",
    value: `${totalDebates * 6}m`,
    icon: Clock,
    color: "text-chart-3"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl p-4 lg:p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold", children: "Your Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Track your debate growth and unlock new heights." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: tiles.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-gradient-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: t.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(t.icon, { className: `h-4 w-4 ${t.color}` })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-2xl font-bold", children: t.value })
    ] }, t.label)) }),
    !history.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mt-6 border-dashed border-border/60 bg-card p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "mx-auto h-10 w-10 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-lg font-semibold", children: "No debates yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Step into the arena to populate your dashboard." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Skill Profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(RadarChart, { data: stats.radar, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarGrid, { stroke: "var(--border)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarAngleAxis, { dataKey: "k", tick: {
            fontSize: 11,
            fill: "var(--muted-foreground)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarRadiusAxis, { tick: {
            fontSize: 10,
            fill: "var(--muted-foreground)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radar, { dataKey: "v", stroke: "var(--primary)", fill: "var(--primary)", fillOpacity: 0.4 })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Score Trend" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: stats.trend, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { stroke: "var(--border)", strokeDasharray: "3 3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "name", tick: {
            fontSize: 11,
            fill: "var(--muted-foreground)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 100], tick: {
            fontSize: 11,
            fill: "var(--muted-foreground)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 12
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "score", stroke: "var(--neon)", strokeWidth: 3, dot: {
            r: 4
          } })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 p-4 lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Skill Breakdown" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: stats.radar, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { stroke: "var(--border)", strokeDasharray: "3 3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "k", tick: {
            fontSize: 11,
            fill: "var(--muted-foreground)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 100], tick: {
            fontSize: 11,
            fill: "var(--muted-foreground)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 12
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "v", fill: "var(--primary)", radius: [8, 8, 0, 0] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-4 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-gradient-card p-4 lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "mb-3 flex items-center gap-2 text-sm font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-4 w-4 text-neon" }),
          " Achievements"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: achievements.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border/60 bg-background/40 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary", children: [
            a.icon === "Trophy" && /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-5 w-5" }),
            a.icon === "Flame" && /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-5 w-5" }),
            a.icon === "Brain" && /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-5 w-5" }),
            a.icon === "Mic" && /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "h-5 w-5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold", children: a.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: a.desc })
          ] })
        ] }, a.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Leaderboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm", children: leaderboard.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: `flex items-center justify-between rounded-md px-2 py-1.5 ${u.name === "You" ? "bg-primary/15" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "w-7 justify-center", children: i + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: u.name === "You" ? "font-semibold text-primary" : "", children: u.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "L",
            u.level,
            " · ",
            u.xp,
            " XP"
          ] })
        ] }, u.name)) })
      ] })
    ] }),
    history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mt-6 border-border/60 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Recent Debates" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border/60 text-sm", children: history.slice(0, 6).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate pr-2", children: r.topic }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 text-xs text-muted-foreground", children: [
          new Date(r.date).toLocaleDateString(),
          " · avg",
          " ",
          Math.round((r.scores.confidence + r.scores.logic + r.scores.clarity + r.scores.communication + r.scores.creativity) / 5)
        ] })
      ] }, r.id)) })
    ] })
  ] });
}
export {
  Dashboard as component
};
