import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as cn } from "./router-Bxl5rGVa.mjs";
const Card = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: cn("rounded-xl border bg-card text-card-foreground shadow", className),
      ...props
    }
  )
);
Card.displayName = "Card";
const CardHeader = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
);
CardHeader.displayName = "CardHeader";
const CardTitle = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: cn("font-semibold leading-none tracking-tight", className),
      ...props
    }
  )
);
CardTitle.displayName = "CardTitle";
const CardDescription = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("text-sm text-muted-foreground", className), ...props })
);
CardDescription.displayName = "CardDescription";
const CardContent = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("p-6 pt-0", className), ...props })
);
CardContent.displayName = "CardContent";
const CardFooter = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
);
CardFooter.displayName = "CardFooter";
const categories = [
  "Technology",
  "Education",
  "AI",
  "Environment",
  "Politics",
  "Social Media",
  "Business",
  "Ethics",
  "Future of Jobs"
];
const topics = [
  {
    id: "ai-jobs",
    title: "AI will replace most human jobs by 2040",
    category: "AI",
    description: "Discuss whether artificial intelligence will displace the majority of jobs in the next two decades.",
    difficulty: "Advanced",
    points: [
      "Automation acceleration",
      "Reskilling potential",
      "New job categories",
      "Economic inequality"
    ],
    sampleArguments: {
      for: [
        "Generative AI already automates white-collar tasks.",
        "Productivity gains incentivize replacement."
      ],
      against: [
        "History shows tech creates more jobs than it destroys.",
        "Human creativity and empathy are irreplaceable."
      ]
    }
  },
  {
    id: "social-media-ban",
    title: "Social media should be banned for under-16s",
    category: "Social Media",
    description: "Should governments restrict social media access for minors to protect mental health?",
    difficulty: "Intermediate",
    points: [
      "Mental health impact",
      "Freedom of expression",
      "Parental responsibility",
      "Enforcement"
    ],
    sampleArguments: {
      for: [
        "Studies link teen social media use to depression.",
        "Algorithms exploit developing brains."
      ],
      against: ["Bans push usage underground.", "Education beats prohibition."]
    }
  },
  {
    id: "online-school",
    title: "Online learning is more effective than classroom learning",
    category: "Education",
    description: "Compare the effectiveness of digital learning environments vs traditional classrooms.",
    difficulty: "Beginner",
    points: ["Flexibility", "Engagement", "Equity of access", "Social skills"],
    sampleArguments: {
      for: ["Self-paced learning improves retention.", "Access for remote students."],
      against: ["Classrooms build social skills.", "In-person mentorship is irreplaceable."]
    }
  },
  {
    id: "climate-nuclear",
    title: "Nuclear energy is essential to fight climate change",
    category: "Environment",
    description: "Is nuclear power a necessary part of the clean energy transition?",
    difficulty: "Advanced",
    points: ["Carbon footprint", "Safety record", "Cost", "Renewable alternatives"],
    sampleArguments: {
      for: ["Nuclear is the densest low-carbon energy.", "Reliability supports renewable grids."],
      against: ["Waste storage is unsolved.", "Renewables are cheaper now."]
    }
  },
  {
    id: "uni-free",
    title: "University education should be free for everyone",
    category: "Education",
    description: "Should higher education be publicly funded?",
    difficulty: "Intermediate",
    points: ["Economic mobility", "Tax burden", "Quality concerns", "Workforce demands"],
    sampleArguments: {
      for: ["Education is a public good.", "Reduces inequality."],
      against: ["High cost to taxpayers.", "Devalues degrees."]
    }
  },
  {
    id: "remote-work",
    title: "Remote work is better than office work",
    category: "Business",
    description: "Has remote work proven more productive and humane than the office?",
    difficulty: "Beginner",
    points: ["Productivity", "Collaboration", "Wellbeing", "Career growth"],
    sampleArguments: {
      for: ["Eliminates commute, boosts focus.", "Wider talent pool."],
      against: ["Weakens culture.", "Harder mentorship for juniors."]
    }
  },
  {
    id: "ai-art",
    title: "AI-generated art deserves the same recognition as human art",
    category: "Ethics",
    description: "Should AI art be valued and credited like human-made art?",
    difficulty: "Intermediate",
    points: [
      "Creativity definition",
      "Training data ethics",
      "Artist livelihood",
      "Cultural value"
    ],
    sampleArguments: {
      for: ["The output sparks emotion regardless of origin.", "Tools have always shaped art."],
      against: ["AI lacks intent and lived experience.", "Trained on uncredited human work."]
    }
  },
  {
    id: "ubi",
    title: "Universal Basic Income is the future of work",
    category: "Future of Jobs",
    description: "Will UBI become necessary as automation expands?",
    difficulty: "Advanced",
    points: ["Automation", "Funding sustainability", "Work motivation", "Inequality"],
    sampleArguments: {
      for: ["Cushions automation shock.", "Trials show wellbeing gains."],
      against: ["Unsustainable cost.", "Reduces work incentive."]
    }
  },
  {
    id: "vote-16",
    title: "The voting age should be lowered to 16",
    category: "Politics",
    description: "Should teenagers gain the right to vote?",
    difficulty: "Beginner",
    points: ["Civic engagement", "Maturity", "Representation", "Education"],
    sampleArguments: {
      for: ["Decisions affect their futures.", "Boosts lifelong civic habits."],
      against: ["Lack of life experience.", "Risk of parental influence."]
    }
  },
  {
    id: "crypto",
    title: "Cryptocurrency will replace traditional banking",
    category: "Technology",
    description: "Can decentralized currencies displace banks?",
    difficulty: "Advanced",
    points: ["Decentralization", "Volatility", "Regulation", "Adoption"],
    sampleArguments: {
      for: ["Borderless and permissionless.", "Inflation hedge in unstable economies."],
      against: ["Volatile and speculative.", "Regulatory uncertainty."]
    }
  }
];
const coachLessons = [
  {
    id: "structure",
    title: "Argument Structure",
    icon: "Layers",
    body: "Use Claim → Reason → Evidence → Impact. Every strong argument anchors on these four pillars.",
    objective: "Build a clear argument in under one minute.",
    steps: [
      "Say one claim that directly answers the topic.",
      "Add the reason your claim should be believed.",
      "Support it with evidence, an example, or a statistic.",
      "Explain the impact: why it matters to people, policy, or the future."
    ],
    drill: "Pick any topic and speak one complete Claim, Reason, Evidence, Impact chain in 60 seconds.",
    video: {
      english: {
        title: "English guidance",
        videoId: "Y3txUGIc6Sg",
        script: "Start with a simple claim. Now add why it is true. Give one example as evidence. Finish by showing the impact. A strong debate point sounds like this: I believe online learning can be effective because it gives students flexibility. For example, recorded lessons let students revise difficult ideas. This matters because learning becomes more personal and less dependent on one classroom speed."
      },
      hindi: {
        title: "Hindi guidance",
        videoId: "PWYalDN_TIU",
        script: "Sabse pehle apna claim bolo. Phir reason batao ki aapki baat kyun sahi hai. Uske baad ek example ya evidence do. Last mein impact batao ki is baat se kya farak padega. Example: Mere hisaab se online learning effective ho sakti hai, kyunki students apni speed se padh sakte hain. Recorded lessons se difficult topic repeat ho jata hai. Iska impact ye hai ki learning zyada personal ban jaati hai."
      }
    }
  },
  {
    id: "rebuttal",
    title: "Rebuttal Techniques",
    icon: "Shield",
    body: "Acknowledge, weaken, then redirect. Show you heard the opponent before dismantling their logic.",
    objective: "Respond to an opponent without sounding defensive.",
    steps: [
      "Acknowledge the strongest part of the opponent's point.",
      "Point out the missing assumption, weak evidence, or limited scope.",
      "Redirect the debate to your stronger standard.",
      "End with a clean comparison: why your side solves more or risks less."
    ],
    drill: "Write one opponent point, then answer it using: I understand..., however..., the bigger issue is...",
    video: {
      english: {
        title: "English guidance",
        videoId: "0K-aoZBKrNs",
        script: "A good rebuttal does not ignore the opponent. First say what they are claiming. Then show the weakness. Finally redirect to your point. For example: I understand the concern that social media helps students connect. However, connection is not the same as healthy development when algorithms reward addiction. The bigger issue is whether platforms are designed for young minds, and that is where restrictions become reasonable."
      },
      hindi: {
        title: "Hindi guidance",
        videoId: "PWYalDN_TIU",
        script: "Achha rebuttal opponent ko ignore nahi karta. Pehle unki baat ko acknowledge karo. Phir weakness dikhao. Last mein debate ko apne strong point par lao. Example: Main maanta hoon ki social media students ko connect karta hai. Lekin connection aur healthy development alag cheezein hain, jab algorithm addiction badhata hai. Badi problem ye hai ki kya platforms young minds ke liye safe design kiye gaye hain."
      }
    }
  },
  {
    id: "speaking",
    title: "Public Speaking",
    icon: "Mic",
    body: "Pace, pause, project. Confident silence is more persuasive than rushed words.",
    objective: "Sound calm, clear, and confident while debating.",
    steps: [
      "Open with a steady voice and one short sentence.",
      "Pause after important words so the audience can absorb them.",
      "Use slightly stronger volume on your claim and impact.",
      "Slow down whenever you introduce evidence or numbers."
    ],
    drill: "Read your argument once fast, then again with a pause after every sentence.",
    video: {
      english: {
        title: "English guidance",
        videoId: "0K-aoZBKrNs",
        script: "Your voice is part of your argument. Speak a little slower than normal conversation. Pause after your claim. Keep your shoulders relaxed. When you say evidence, slow down so people can trust the detail. Try this rhythm: claim, pause, reason, pause, evidence, pause, impact. Confidence is not shouting. Confidence is control."
      },
      hindi: {
        title: "Hindi guidance",
        videoId: "PWYalDN_TIU",
        script: "Aapki voice bhi argument ka part hai. Normal baat-cheet se thoda dheere bolo. Claim ke baad pause lo. Shoulders relaxed rakho. Evidence bolte waqt speed slow karo, taaki audience detail samajh sake. Rhythm yaad rakho: claim, pause, reason, pause, evidence, pause, impact. Confidence chillana nahi, control hota hai."
      }
    }
  },
  {
    id: "logic",
    title: "Logical Reasoning",
    icon: "Brain",
    body: "Spot fallacies: ad hominem, straw man, false cause. Name them respectfully when used against you.",
    objective: "Find weak reasoning and explain it respectfully.",
    steps: [
      "Separate the claim from the evidence.",
      "Ask whether the evidence actually proves the claim.",
      "Look for exaggeration, personal attacks, or false cause.",
      "Challenge the reasoning, not the person."
    ],
    drill: "Take one debate statement and ask: What proof would make this claim believable?",
    video: {
      english: {
        title: "English guidance",
        videoId: "1TSkkxu8on0",
        script: "Logical reasoning means checking the bridge between evidence and claim. If someone says one example proves a whole rule, that may be overgeneralization. If they attack the speaker instead of the idea, that is ad hominem. In debate, say it politely: The example is useful, but it does not prove the whole claim. Can we compare broader evidence?"
      },
      hindi: {
        title: "Hindi guidance",
        videoId: "PWYalDN_TIU",
        script: "Logical reasoning ka matlab hai evidence aur claim ke beech ka connection check karna. Agar koi ek example se pura rule prove kar raha hai, to ye overgeneralization ho sakta hai. Agar idea ke bajay speaker par attack ho, to ad hominem hai. Debate mein politely bolo: Example useful hai, lekin ye poora claim prove nahi karta. Kya hum broader evidence compare kar sakte hain?"
      }
    }
  },
  {
    id: "confidence",
    title: "Confidence Building",
    icon: "Zap",
    body: "Posture, eye contact, breath. Confidence is a skill you can rehearse.",
    objective: "Reduce nervousness before and during a debate.",
    steps: [
      "Take two slow breaths before your first sentence.",
      "Stand or sit tall with both feet grounded.",
      "Look at one listener or the camera while making your claim.",
      "Use a prepared opening line so you never start blank."
    ],
    drill: "Record a 30-second opening statement and repeat it three times with slower breathing.",
    video: {
      english: {
        title: "English guidance",
        videoId: "0K-aoZBKrNs",
        script: "Confidence grows from preparation. Before speaking, breathe in for four counts and out for four counts. Start with a prepared sentence: My position is clear. Then continue with your reason. Keep your body still when you make the first claim. Small control creates visible confidence."
      },
      hindi: {
        title: "Hindi guidance",
        videoId: "PWYalDN_TIU",
        script: "Confidence preparation se aata hai. Bolne se pehle four counts mein saans lo aur four counts mein chhodo. Ek prepared line se start karo: Mera position clear hai. Phir apna reason bolo. Pehla claim bolte waqt body still rakho. Chhota control visible confidence banata hai."
      }
    }
  },
  {
    id: "framing",
    title: "Framing the Debate",
    icon: "Frame",
    body: "Define the terms first. Whoever sets the frame usually wins the argument.",
    objective: "Set fair definitions before the debate gets messy.",
    steps: [
      "Define the key words in the motion.",
      "Name the standard both sides should be judged by.",
      "Show why your standard is fair and practical.",
      "Keep returning to that standard during rebuttal."
    ],
    drill: "For one topic, write: This debate should be judged by..., because...",
    video: {
      english: {
        title: "English guidance",
        videoId: "Y3txUGIc6Sg",
        script: "Framing tells the audience how to judge the debate. If the topic is remote work, do not only ask whether it feels comfortable. Frame it around productivity, wellbeing, and access to opportunity. Say: This debate should be judged by long-term performance and worker wellbeing. That makes your argument easier to follow and harder to distract from."
      },
      hindi: {
        title: "Hindi guidance",
        videoId: "PWYalDN_TIU",
        script: "Framing audience ko batata hai ki debate ko kaise judge karna hai. Agar topic remote work hai, sirf comfort par baat mat karo. Frame productivity, wellbeing aur opportunity access par set karo. Bolo: Is debate ko long-term performance aur worker wellbeing se judge karna chahiye. Isse argument clear aur focused rahega."
      }
    }
  }
];
const achievements = [
  { id: "first", title: "First Debate", desc: "Complete your first debate", icon: "Trophy" },
  { id: "streak3", title: "On Fire", desc: "3-day debate streak", icon: "Flame" },
  { id: "logic", title: "Master Logician", desc: "Score 90+ on logic", icon: "Brain" },
  { id: "voice", title: "Silver Tongue", desc: "Score 90+ on clarity", icon: "Mic" }
];
const leaderboard = [
  { name: "Aanya R.", xp: 4820, level: 18 },
  { name: "Marcus L.", xp: 4310, level: 16 },
  { name: "Priya S.", xp: 3990, level: 15 },
  { name: "You", xp: 3120, level: 12 },
  { name: "Diego F.", xp: 2880, level: 11 }
];
const testimonials = [
  {
    name: "Sara K.",
    role: "Debate Club Captain",
    quote: "The AI sparring helped me crush my mock interviews. Game changer."
  },
  {
    name: "Liam P.",
    role: "Engineering Student",
    quote: "Finally a tool that builds real critical thinking — not just trivia."
  },
  {
    name: "Noor A.",
    role: "Public Speaking Coach",
    quote: "I recommend this to every student preparing for MUN and competitions."
  }
];
const personalities = {
  Friendly: {
    intro: [
      "Great point! Let me build on that gently —",
      "I love your angle. Have you considered —",
      "That's thoughtful. One thing to add —"
    ],
    counters: [
      "Still, evidence suggests the opposite when we look at long-term data.",
      "I hear you, but the trade-offs may outweigh the benefits.",
      "There's a softer counterpoint: most studies actually nuance this."
    ],
    questions: [
      "What would change your mind?",
      "Could you share a real-world example?",
      "How would this work at scale?"
    ]
  },
  Strict: {
    intro: [
      "That argument is incomplete.",
      "You haven't defined your terms.",
      "Your premise is unsupported."
    ],
    counters: [
      "Provide evidence or the claim collapses.",
      "That's correlation, not causation.",
      "You're moving the goalposts."
    ],
    questions: [
      "Cite a credible source.",
      "Define your key term precisely.",
      "What is your strongest piece of evidence?"
    ]
  },
  Logical: {
    intro: [
      "Premise accepted. However —",
      "Let's break this down syllogistically.",
      "If A leads to B, then —"
    ],
    counters: [
      "Your conclusion doesn't follow from the premises.",
      "There's a hidden assumption here that fails under scrutiny.",
      "The base rate fallacy applies."
    ],
    questions: [
      "What's the logical structure of your claim?",
      "Which assumption is load-bearing?",
      "Where does the chain of reasoning break?"
    ]
  },
  Funny: {
    intro: [
      "Bold claim! Almost as bold as pineapple on pizza —",
      "Okay okay, hot take detected 🔥 —",
      "Spicy! Let me serve a counter —"
    ],
    counters: [
      "But history would like a word with you.",
      "Cool theory — reality begs to differ.",
      "That argument has more holes than my socks."
    ],
    questions: [
      "Want to try that again with evidence?",
      "If you're right, why isn't everyone doing it?",
      "Best meme defense of your point?"
    ]
  }
};
function generateAIResponse(opts) {
  if (!isMeaningfulArgument(opts.userMessage)) {
    return `I can't treat that as a debate argument yet. Please write a clear claim about "${opts.topic}" with a reason, for example: "I support this because..." or "I disagree because...".`;
  }
  const p = personalities[opts.personality];
  const intro = p.intro[Math.floor(Math.random() * p.intro.length)];
  const counter = p.counters[Math.floor(Math.random() * p.counters.length)];
  const question = p.questions[Math.floor(Math.random() * p.questions.length)];
  const aiSide = opts.side === "For" ? "Against" : "For";
  return `${intro} On the topic "${opts.topic}", I'm arguing ${aiSide}. ${counter} ${question}`;
}
function scoreArgument(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!isMeaningfulArgument(text)) {
    return {
      confidence: 8,
      logic: 5,
      clarity: 8,
      communication: 6,
      creativity: 5
    };
  }
  const len = words.length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const avgSentenceLen = len / Math.max(sentences, 1);
  const hasEvidence = /(study|research|data|evidence|example|report|statistic|fact|%|\d{4}|according to)/i.test(text);
  const hasStructure = /(first|second|third|because|therefore|however|moreover|in conclusion|on the other hand|additionally|furthermore)/i.test(
    text
  );
  const hasLogic = /(if|then|thus|hence|consequently|as a result)/i.test(text);
  const hasQuestion = /\?/.test(text);
  const hasCounter = /(while|although|despite|notwithstanding|counterargument|opponent|critic)/i.test(text);
  const uniqueWords = new Set(words.map((w) => w.toLowerCase()));
  const repetitionRatio = uniqueWords.size / len;
  const shortWords = words.filter((w) => w.length < 3).length;
  const shortWordRatio = shortWords / len;
  const gibberishPenalty = repetitionRatio < 0.3 || shortWordRatio > 0.6 ? -20 : 0;
  const base = Math.min(85, 30 + len * 0.8 + sentences * 2);
  const coherenceBonus = avgSentenceLen > 5 && avgSentenceLen < 25 ? 10 : -5;
  return {
    confidence: clamp(
      base + coherenceBonus + (hasQuestion ? 5 : 0) + gibberishPenalty + Math.random() * 8
    ),
    logic: clamp(
      base + (hasStructure ? 10 : -5) + (hasLogic ? 8 : 0) + gibberishPenalty + Math.random() * 8
    ),
    clarity: clamp(
      base + (avgSentenceLen > 8 && avgSentenceLen < 20 ? 12 : -8) + gibberishPenalty + Math.random() * 8
    ),
    communication: clamp(
      base + (hasCounter ? 6 : 0) + (sentences > 2 ? 4 : -4) + gibberishPenalty + Math.random() * 8
    ),
    creativity: clamp(
      base + (hasEvidence ? 8 : 0) + (uniqueWords.size > len * 0.5 ? 6 : -4) + gibberishPenalty + Math.random() * 8
    )
  };
}
function clamp(n) {
  return Math.max(0, Math.min(99, Math.round(n)));
}
function isMeaningfulArgument(text) {
  const words = text.trim().toLowerCase().split(/\s+/).map((word) => word.replace(/[^a-z0-9]/g, "")).filter(Boolean);
  if (words.length < 8) return false;
  const meaningfulWords = words.filter((word) => {
    const hasVowel = /[aeiou]/.test(word);
    const hasNumber = /\d/.test(word);
    const hasLongConsonantRun = /[bcdfghjklmnpqrstvwxyz]{6,}/.test(word);
    return (hasVowel || hasNumber) && !hasLongConsonantRun && word.length <= 22;
  });
  const meaningfulRatio = meaningfulWords.length / words.length;
  const uniqueRatio = new Set(words).size / words.length;
  const hasArgumentSignal = /(because|therefore|since|so|should|must|will|can|cannot|however|evidence|example|impact|reason|support|oppose|agree|disagree)/i.test(
    text
  );
  return meaningfulRatio >= 0.65 && uniqueRatio >= 0.45 && hasArgumentSignal;
}
function getFeedbackText(scores, scoredText) {
  if (!isMeaningfulArgument(scoredText)) {
    return "This could not be scored as a real debate argument. Please write a clear claim with a reason, evidence or example, and an impact. Random words or unrelated text should receive very low scores.";
  }
  return `${scores.logic > 80 ? "Your argument was logically strong with clear reasoning." : scores.logic > 60 ? "Solid logic, but could use more structure." : "Logic needs work; focus on clear premises and conclusions."} ${scores.clarity > 80 ? "Clarity was excellent, easy to follow." : scores.clarity > 60 ? "Mostly clear, but tighten up the phrasing." : "Clarity suffered; aim for concise, direct language."} ${scores.confidence > 80 ? "You projected confidence effectively." : "Build more confidence through practice."} ${scores.communication > 80 ? "Great communication skills shown." : "Work on engaging your audience."} ${scores.creativity > 80 ? "Creative approach stood out." : "Add more original insights next time."}`;
}
const debateTips = [
  "Open with a clear thesis in one sentence.",
  "Use the PEEL structure: Point, Evidence, Explain, Link.",
  "Name a counterargument before your opponent does.",
  "Pause for two seconds before answering tough questions.",
  "Cite a number — specificity wins minds.",
  "End with the impact: 'and that's why this matters.'"
];
const suggestedPhrases = [
  "The evidence clearly indicates that…",
  "While I appreciate that view, consider…",
  "A more nuanced reading suggests…",
  "Three reasons support my position. First…",
  "To put this in perspective…",
  "The strongest counterargument would be… and here's why it fails:"
];
export {
  Card as C,
  achievements as a,
  coachLessons as b,
  categories as c,
  debateTips as d,
  getFeedbackText as e,
  suggestedPhrases as f,
  generateAIResponse as g,
  topics as h,
  isMeaningfulArgument as i,
  leaderboard as l,
  scoreArgument as s,
  testimonials as t
};
