import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { h as topics, s as scoreArgument, g as generateAIResponse, e as getFeedbackText, C as Card } from "./mockData-BGEOXiS6.mjs";
import { u as useLocalStorage } from "./useLocalStorage-D_RdTxIs.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { B as Badge } from "./badge-ydnN-x6W.mjs";
import { B as Button, I as Input, c as cn } from "./router-Bxl5rGVa.mjs";
import { R as Root2, V as Value, T as Trigger, I as Icon, P as Portal, C as Content2, f as Viewport, a as Item, b as ItemIndicator, c as ItemText, d as ScrollUpButton, S as ScrollDownButton, L as Label, e as Separator } from "../_libs/radix-ui__react-select.mjs";
import { v as Sparkles, R as RotateCcw, T as Timer, s as Play, r as Pause, b as Bot, J as VolumeX, V as Volume2, U as User, t as Send, e as ChevronDown, d as Check, f as ChevronUp } from "../_libs/lucide-react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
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
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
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
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
const TopicBrief = reactExports.memo(function TopicBrief2({
  topic,
  side
}) {
  const starterIdeas = side === "For" ? topic.sampleArguments.for : topic.sampleArguments.against;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-card/90 p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: topic.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", children: topic.difficulty })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 text-base font-bold leading-snug", children: topic.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: topic.description }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: "Key angles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: topic.points.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md bg-muted px-2.5 py-1 text-xs", children: point }, point)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border-t border-border/60 pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: [
        side,
        " starter"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed", children: starterIdeas[0] })
    ] })
  ] });
});
const Select = Root2;
const SelectValue = Value;
const SelectTrigger = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Trigger,
  {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = Trigger.displayName;
const SelectScrollUpButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = ScrollUpButton.displayName;
const SelectScrollDownButton = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = ScrollDownButton.displayName;
const SelectContent = reactExports.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Content2,
  {
    ref,
    className: cn(
      "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Viewport,
        {
          className: cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = Content2.displayName;
const SelectLabel = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = Label.displayName;
const SelectItem = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ItemText, { children })
    ]
  }
));
SelectItem.displayName = Item.displayName;
const SelectSeparator = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = Separator.displayName;
const DebateSetup = reactExports.memo(function DebateSetup2({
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
  reset
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border/60 bg-gradient-card p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "flex items-center gap-2 text-sm font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-neon" }),
      " Debate Setup"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-muted-foreground", children: "Topic" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: topicId, onValueChange: setTopicId, disabled: running, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: topics.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t.id, children: t.title }, t.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-muted-foreground", children: "Difficulty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: difficulty,
            onValueChange: (v) => setDifficulty(v),
            disabled: running,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["Beginner", "Intermediate", "Advanced"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-muted-foreground", children: "AI Personality" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: personality,
            onValueChange: (v) => setPersonality(v),
            disabled: running,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["Friendly", "Strict", "Logical", "Funny"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: d, children: [
                d,
                " AI"
              ] }, d)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-xs text-muted-foreground", children: "Your Side" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: ["For", "Against"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: side === s ? "default" : "outline",
            size: "sm",
            disabled: running,
            onClick: () => setSide(s),
            children: s
          },
          s
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
        !running && !finished && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: startDebate, className: "flex-1 bg-gradient-hero shadow-glow", children: "Start Debate" }),
        (running || finished) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: finish, variant: "default", className: "flex-1", disabled: finished, children: "End & Score" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: reset, variant: "outline", size: "icon", "aria-label": "Reset", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" }) })
        ] })
      ] })
    ] })
  ] });
});
const TypingIndicator = reactExports.memo(function TypingIndicator2() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "h-4 w-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl rounded-tl-sm bg-muted px-4 py-3 shadow-sm border border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60",
          style: { animationDelay: "0ms" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60",
          style: { animationDelay: "150ms" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/60",
          style: { animationDelay: "300ms" }
        }
      )
    ] }) })
  ] });
});
const DebateArena = reactExports.memo(function DebateArena2({
  topic,
  difficulty,
  personality,
  messages,
  input,
  setInput,
  typing,
  round,
  seconds,
  running,
  finished,
  paused,
  onSend,
  speakingId,
  onSpeak,
  onTogglePause
}) {
  const scrollRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);
  const mins = Math.floor(seconds / 60);
  const secs = (seconds % 60).toString().padStart(2, "0");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-0 flex-col gap-3 xl:sticky xl:top-20 xl:h-[calc(100vh_-_6rem)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex items-center justify-between border-border/60 bg-card/90 p-3 backdrop-blur-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: paused ? "destructive" : "secondary",
            className: "gap-1 font-mono transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "h-3 w-3" }),
              " ",
              mins,
              ":",
              secs
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "hidden sm:inline-flex border-primary/20", children: [
          "Round ",
          round
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/15 text-primary hover:bg-primary/25 transition-colors", children: [
          personality,
          " AI"
        ] }),
        running && !finished && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-6 w-6 ml-1 hover:bg-primary/10",
            onClick: onTogglePause,
            "aria-label": paused ? "Resume debate" : "Pause debate",
            children: paused ? /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4 text-primary" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden text-xs text-muted-foreground sm:block", children: [
        topic.category,
        " · ",
        difficulty
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex min-h-0 flex-1 flex-col border-border/60 bg-card/90 backdrop-blur-sm shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          ref: scrollRef,
          className: "flex-1 space-y-4 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40 transition-colors",
          children: [
            messages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col items-center justify-center text-center text-muted-foreground animate-fade-in", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "mb-4 h-12 w-12 text-primary/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-medium text-foreground", children: "Ready to start?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Configure your debate and hit Start." })
            ] }),
            messages.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex gap-3 animate-fade-in ${m.role === "user" ? "justify-end" : "justify-start"}`,
                children: [
                  m.role === "ai" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: `group relative max-w-[85%] sm:max-w-[78%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm border ${m.role === "user" ? "rounded-tr-sm bg-primary/95 text-primary-foreground border-primary" : "rounded-tl-sm bg-muted/80 text-foreground border-border/40"}`,
                      children: [
                        m.text,
                        m.role === "ai" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            type: "button",
                            variant: "ghost",
                            size: "icon",
                            className: `absolute -right-10 bottom-0 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${speakingId === m.id ? "opacity-100" : ""}`,
                            "aria-label": speakingId === m.id ? "Stop voice" : "Play voice",
                            onClick: () => onSpeak(m.text, m.id),
                            children: speakingId === m.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "h-4 w-4 text-destructive" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "h-4 w-4 text-muted-foreground hover:text-primary transition-colors" })
                          }
                        )
                      ]
                    }
                  ),
                  m.role === "user" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4" }) })
                ]
              },
              m.id
            )),
            typing && /* @__PURE__ */ jsxRuntimeExports.jsx(TypingIndicator, {})
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: (e) => {
            e.preventDefault();
            onSend();
          },
          className: "flex gap-2 border-t border-border/60 p-3 bg-muted/20",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: input,
                onChange: (e) => setInput(e.target.value),
                placeholder: typing ? "AI is responding..." : paused ? "Debate paused..." : running ? "Type your argument…" : "Start the debate to begin",
                disabled: !running || finished || paused || typing,
                "aria-label": "Your argument",
                className: "border-border/60 focus-visible:ring-primary/50 bg-background"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: !running || finished || paused || typing || !input.trim(),
                className: "shrink-0 transition-transform active:scale-95",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" })
              }
            )
          ]
        }
      )
    ] })
  ] });
});
const DebateResults = reactExports.lazy(() => import("./DebateResults-EAsgD7tC.mjs").then((m) => ({
  default: m.DebateResults
})));
function DebatePage() {
  const [topicId, setTopicId] = reactExports.useState(topics[0].id);
  const [difficulty, setDifficulty] = reactExports.useState("Intermediate");
  const [personality, setPersonality] = reactExports.useState("Logical");
  const [side, setSide] = reactExports.useState("For");
  const [messages, setMessages] = reactExports.useState([]);
  const [input, setInput] = reactExports.useState("");
  const [typing, setTyping] = reactExports.useState(false);
  const [round, setRound] = reactExports.useState(1);
  const [seconds, setSeconds] = reactExports.useState(180);
  const [running, setRunning] = reactExports.useState(false);
  const [finished, setFinished] = reactExports.useState(false);
  const [scores, setScores] = reactExports.useState(null);
  const [scoredText, setScoredText] = reactExports.useState("");
  const [speakingId, setSpeakingId] = reactExports.useState(null);
  const [paused, setPaused] = reactExports.useState(false);
  const [, setHistory] = useLocalStorage("debate-history", []);
  const responseTimeoutRef = reactExports.useRef(null);
  const debateRunRef = reactExports.useRef(0);
  const topic = reactExports.useMemo(() => topics.find((t) => t.id === topicId), [topicId]);
  const clearPendingAIResponse = reactExports.useCallback(() => {
    if (responseTimeoutRef.current) {
      clearTimeout(responseTimeoutRef.current);
      responseTimeoutRef.current = null;
    }
  }, []);
  const speak = reactExports.useCallback((text, id) => {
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
  }, [speakingId]);
  const finish = reactExports.useCallback(() => {
    clearPendingAIResponse();
    debateRunRef.current += 1;
    const userText = messages.filter((m) => m.role === "user").map((m) => m.text).join(" ");
    const s = scoreArgument(userText || "no argument");
    setScores(s);
    setScoredText(userText);
    setFinished(true);
    setRunning(false);
    setTyping(false);
    setPaused(false);
    window.speechSynthesis?.cancel();
    setSpeakingId(null);
    setHistory((h) => [{
      id: crypto.randomUUID(),
      topic: topic.title,
      date: Date.now(),
      scores: s
    }, ...h].slice(0, 50));
    toast.success("Debate complete! Feedback ready.");
  }, [clearPendingAIResponse, messages, topic.title, setHistory]);
  reactExports.useEffect(() => {
    if (!running || finished || paused) return;
    if (seconds <= 0) {
      setRunning(false);
      finish();
      return;
    }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1e3);
    return () => clearTimeout(id);
  }, [running, seconds, finished, paused, finish]);
  reactExports.useEffect(() => {
    return () => {
      clearPendingAIResponse();
      window.speechSynthesis?.cancel();
    };
  }, [clearPendingAIResponse]);
  const startDebate = reactExports.useCallback(() => {
    clearPendingAIResponse();
    debateRunRef.current += 1;
    setMessages([{
      id: crypto.randomUUID(),
      role: "ai",
      text: `Welcome! Today's topic: "${topic.title}". You're arguing ${side}, I'm arguing ${side === "For" ? "Against" : "For"}. Difficulty: ${difficulty}. Make your opening statement.`,
      ts: Date.now()
    }]);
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
  const send = reactExports.useCallback(() => {
    if (!input.trim() || !running || finished || paused || typing) return;
    const userMsg = {
      id: crypto.randomUUID(),
      role: "user",
      text: input.trim(),
      ts: Date.now()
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
      const ai = generateAIResponse({
        personality,
        side,
        userMessage: text,
        topic: topic.title
      });
      setMessages((m) => [...m, {
        id: crypto.randomUUID(),
        role: "ai",
        text: ai,
        ts: Date.now()
      }]);
      setTyping(false);
      setRound((r) => r + 1);
    }, delay);
  }, [input, running, finished, paused, typing, personality, side, topic.title]);
  const reset = reactExports.useCallback(() => {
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
  const handleTogglePause = reactExports.useCallback(() => {
    setPaused((p) => !p);
  }, []);
  const handleDownloadTranscript = reactExports.useCallback(() => {
    const text = messages.map((m) => `[${m.role.toUpperCase()}] - ${new Date(m.ts).toLocaleTimeString()}
${m.text}
`).join("\n");
    const blob = new Blob([text], {
      type: "text/plain"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `debate-transcript-${topic.title.toLowerCase().replace(/\\s+/g, "-")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [messages, topic.title]);
  (seconds % 60).toString().padStart(2, "0");
  const feedbackText = scores ? getFeedbackText(scores, scoredText) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl p-4 lg:p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-stretch gap-4 xl:grid-cols-[360px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 xl:sticky xl:top-20 xl:self-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DebateSetup, { topicId, setTopicId, difficulty, setDifficulty, personality, setPersonality, side, setSide, running, finished, startDebate, finish, reset }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TopicBrief, { topic, side })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DebateArena, { topic, difficulty, personality, messages, input, setInput, typing, round, seconds, running, finished, paused, onSend: send, speakingId, onSpeak: speak, onTogglePause: handleTogglePause })
    ] }),
    scores && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 animate-pulse rounded-xl bg-card border border-border/60" }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(DebateResults, { scores, scoredText, feedbackText, speaking: speakingId === "feedback", onSpeakFeedback: () => speak(feedbackText, "feedback"), onDownloadTranscript: handleDownloadTranscript }) }) })
  ] });
}
export {
  DebatePage as component
};
