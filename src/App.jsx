import { useEffect, useState } from "react";

const TODAY = new Date(2026, 5, 10);
const BIRTHDAY = new Date(2026, 6, 3);
const START = new Date(2026, 4, 2);
const daysToB = Math.ceil((BIRTHDAY - TODAY) / 86400000);
const daysSinceStart = Math.ceil((TODAY - START) / 86400000);
const totalJourney = Math.ceil((BIRTHDAY - START) / 86400000);
const progressPct = Math.round((daysSinceStart / totalJourney) * 100);

const PHASES = [
  {
    id: "now",
    label: "NOW",
    period: "June 10 · Day 39",
    title: "Where You Stand",
    color: "#E8A020",
    weight: "73.7 kg",
    bf: "~19.5%",
    bullets: [
      "Real muscle base already exists — shoulders, arms, chest all developed",
      "Fat layer at 19.5% is hiding everything underneath",
      "Creatine fully loaded, metabolism elevated, jogging started",
      "Sleep improving but not yet locked in",
    ],
    honest: "The muscle you want is already there. You're uncovering it, not building from zero.",
  },
  {
    id: "w1",
    label: "WEEK 1–2",
    period: "June 10–23 · Holidays",
    title: "The Invisible Work",
    color: "#9B59B6",
    weight: "73.0–73.5 kg",
    bf: "~19%",
    bullets: [
      "Scale fluctuates ±0.5 kg daily — this is normal, not failure",
      "Fat cells are shrinking but the visual change hasn't arrived yet",
      "Face creatine puffiness starts settling — jaw slightly sharper",
      "Gym energy improves as sleep schedule locks in",
      "Arms look flatter some days — glycogen fluctuation, not muscle loss",
    ],
    honest: "You won't see much in the mirror yet. The work is happening at the cellular level. Stay the course.",
  },
  {
    id: "w3",
    label: "WEEK 3–4",
    period: "June 23 – July 3 · Birthday",
    title: "The Mirror Starts Confirming",
    color: "#2ECC71",
    weight: "72.0–73.0 kg",
    bf: "~18%",
    bullets: [
      "Face visibly leaner — jawline sharper, less roundness",
      "Lower belly noticeably flatter than June 10 photos",
      "Arms look defined even without pumping — veins may appear",
      "Chest has more visible shape",
      "Birthday physique: noticeably different from where you started",
    ],
    honest: "This is where it clicks. People around you will start noticing before you do.",
  },
  {
    id: "m2",
    label: "MONTH 2",
    period: "July – August 2026",
    title: "Definition Arrives",
    color: "#3498DB",
    weight: "70–72 kg",
    bf: "~16–17%",
    bullets: [
      "Upper abs outline visible when lighting is right",
      "Arms look genuinely big — not just when pumped",
      "V-taper starting to show (wider shoulders, narrower waist)",
      "Face is lean, cheekbones visible",
      "Clothes fit completely differently — boxy tees look exactly right",
    ],
    honest: "This is when your effort becomes undeniable to yourself and others.",
  },
  {
    id: "m34",
    label: "MONTH 3–4",
    period: "September – October 2026",
    title: "The Body Reveals Itself",
    color: "#E74C3C",
    weight: "68–70 kg",
    bf: "~13–15%",
    bullets: [
      "Clear 4-pack visible in normal lighting",
      "Arms look defined all day, not just post-workout",
      "Muscle separation visible in shoulders and chest",
      "This is the biggest visual leap of the entire journey",
      "Strength in the gym near peak natural levels",
    ],
    honest: "Most people never reach this because they quit during Month 1 and 2. You won't.",
  },
  {
    id: "m56",
    label: "MONTH 5–6",
    period: "November – December 2026",
    title: "Dream Physique Territory",
    color: "#E8A020",
    weight: "66–68 kg",
    bf: "~10–12%",
    bullets: [
      "The body in those reference photos you sent — this range",
      "6-pack visible, arms full and defined simultaneously",
      "Face lean, jawline sharp, neck defined",
      "Muscles look bigger than at 74 kg because fat no longer hides them",
      "This is the version of yourself you've been working toward",
    ],
    honest: "The trainer who said 6 years was wrong. This is your 6-month mark if you stay consistent.",
  },
];

const DIET = [
  {
    time: "7:00 AM",
    label: "Breakfast",
    emoji: "🌅",
    color: "#E8A020",
    tag: "42g protein · 691 kcal",
    items: [
      { name: "Oats", amount: "84g" },
      { name: "Super You Chocolate", amount: "40g scoop (26g protein)" },
      { name: "Amul Taza milk", amount: "176ml" },
      { name: "Banana", amount: "120g" },
      { name: "Man Matters gummy", amount: "1" },
    ],
    note: "Mix everything the night before. Ready when you wake up. Don't skip the banana — potassium matters.",
  },
  {
    time: "9:30 AM",
    label: "Morning Fruit",
    emoji: "🍉",
    color: "#2ECC71",
    tag: "~3g protein · 134 kcal",
    items: [
      { name: "Watermelon or papaya", amount: "480g" },
    ],
    note: "No mango during this phase. Too much sugar. Watermelon and papaya only.",
  },
  {
    time: "12:30 PM",
    label: "Lunch",
    emoji: "🍽️",
    color: "#3498DB",
    tag: "~35g protein · 570 kcal",
    items: [
      { name: "Chapatis", amount: "3" },
      { name: "Soya bean (cooked) OR paneer", amount: "350g cooked / 200g paneer" },
      { name: "Dahi", amount: "230g (1 katori)" },
    ],
    note: "Soya ONLY at lunch — you'll walk after. Paneer on days you won't walk much. Both are correct.",
  },
  {
    time: "3:30 PM",
    label: "Afternoon Snack",
    emoji: "🌰",
    color: "#9B59B6",
    tag: "13g protein · 196 kcal",
    items: [
      { name: "Roasted chana", amount: "50g" },
    ],
    note: "Carry this from home. Eat it consistently — it bridges the gap to pre-workout.",
  },
  {
    time: "5:15 PM",
    label: "Pre-Workout",
    emoji: "⚡",
    color: "#E74C3C",
    tag: "~1g protein · 170 kcal",
    items: [
      { name: "Black coffee (Nescafe sachet)", amount: "1 cup hot" },
      { name: "Banana", amount: "1 medium (120g)" },
    ],
    note: "Banana gives fast carbs for the session. Coffee is your stimulant. Nothing else needed.",
  },
  {
    time: "5:45 PM",
    label: "Gym",
    emoji: "🏋️",
    color: "#E8A020",
    tag: "Creatine · 0 kcal",
    items: [
      { name: "Wellcore Creatine Monohydrate", amount: "5g in water bottle" },
    ],
    note: "Drink the creatine water throughout the session. Consistency beats timing — same amount every day.",
  },
  {
    time: "8:00 PM",
    label: "Dinner",
    emoji: "🌙",
    color: "#2ECC71",
    tag: "~50g protein · 750 kcal",
    items: [
      { name: "Chapatis", amount: "3" },
      { name: "Whole eggs, bhurji", amount: "7 eggs" },
      { name: "Dahi (optional)", amount: "230g if hungry" },
    ],
    note: "Whole eggs only — yolk has half the protein and all the vitamins. 7 not 6. Cook with minimal oil.",
  },
  {
    time: "8:20 PM",
    label: "Post-Dinner Walk",
    emoji: "🚶",
    color: "#9B59B6",
    tag: "Digestion · Cortisol",
    items: [
      { name: "15-20 min slow walk", amount: "Around building/colony" },
    ],
    note: "Not for burning calories. Solves gas, digestion, and lowers post-meal blood sugar. Sleep quality improves.",
  },
  {
    time: "10:30 PM",
    label: "Sleep",
    emoji: "😴",
    color: "#3498DB",
    tag: "Non-negotiable",
    items: [
      { name: "Lights off, phone down", amount: "Asleep by 10:30" },
    ],
    note: "Wind down starts 10:00 PM. This single habit is worth more than any supplement or food change.",
  },
];

const ASTERISKS = [
  {
    icon: "😴",
    title: "Sleep is your #1 supplement",
    color: "#3498DB",
    body: "7.5–8 hours, consistently. Lights off by 10:30 PM. This is where growth hormone is released, fat is burned, and muscles are built. No diet or training program compensates for broken sleep. Cortisol from poor sleep specifically deposits fat on your belly and blocks fat loss there.",
    rule: "If you only do one thing right, make it sleep."
  },
  {
    icon: "📊",
    title: "The scale will lie to you weekly",
    color: "#E8A020",
    body: "Daily weight fluctuates 1–2 kg based on water, food, sodium, sleep, and creatine. A single high reading means nothing. Only weekly averages tell the truth. Weigh every morning after poop, same conditions. If the weekly average is dropping or flat, you're winning.",
    rule: "Judge weekly averages. Ignore daily noise."
  },
  {
    icon: "🧂",
    title: "Sodium and water retention",
    color: "#9B59B6",
    body: "High sodium days (extra masala, eating out, chips) cause temporary water retention of 0.5–1 kg overnight. This looks like fat gain but disappears in 24–48 hours. Don't panic when the scale jumps after eating out. It's water, not fat.",
    rule: "After a high sodium day, drink more water — not less."
  },
  {
    icon: "💪",
    title: "Flat arms ≠ muscle loss",
    color: "#2ECC71",
    body: "When you reduce carbs or don't eat enough, muscles lose glycogen water and look flat and smaller. This is not muscle loss — the fiber is still there. When you eat properly and train, they fill back up. Don't panic when arms look small some mornings.",
    rule: "Flat in the morning after good training = glycogen depleted. Eat your carbs."
  },
  {
    icon: "🌙",
    title: "Soya rule",
    color: "#E74C3C",
    body: "Soya at lunch only — you walk after college and the gas passes. Never at dinner — less movement after 8 PM means guaranteed bloating all night. Paneer and eggs are your dinner proteins always.",
    rule: "Soya = lunch. Eggs/paneer = dinner. No exceptions."
  },
  {
    icon: "🍌",
    title: "On rest days",
    color: "#E8A020",
    body: "Same food as gym days except skip the pre-workout banana. Your calorie need drops slightly on rest days but not by much — muscles are still repairing and need fuel. Don't eat significantly less on rest days thinking you earned fewer calories by not training.",
    rule: "Rest day = same food minus pre-workout banana only."
  },
  {
    icon: "😤",
    title: "When frustration hits",
    color: "#E74C3C",
    body: "Bad days will come. Haircut gone wrong. Mirror looks the same. Scale goes up. Craving junk. On those days the only job is: eat the plan, sleep on time, show up tomorrow. One bad meal doesn't ruin a week. One bad week doesn't ruin a month. Quitting does.",
    rule: "Bad days are part of the plan. Quitting is not."
  },
  {
    icon: "⏰",
    title: "Dinner to sleep gap",
    color: "#9B59B6",
    body: "Minimum 90 minutes between finishing dinner and lying down. Lying down immediately after a large meal slows digestion, increases acid reflux risk, and disrupts sleep quality. The 15-20 min walk after dinner solves this automatically.",
    rule: "Eat by 8:00 PM. Sleep at 10:30 PM. Gap = 2.5 hours."
  },
];

const MINDSET = [
  {
    title: "Your body right now is a construction site, not a failure",
    body: "Looking at your June 10 photos — you have shoulder width, arm shape, and chest development that most people don't have after months of training. The belly fat is not evidence that nothing worked. It's the last layer between you and the physique underneath. Construction sites look messy before the building is finished.",
    icon: "🏗️",
    color: "#E8A020",
  },
  {
    title: "The guy in those reference photos had a starting point too",
    body: "Every person with a physique you admire was once standing in a bathroom mirror frustrated at exactly what you're frustrated at. The only difference between them and someone who never got there is they kept showing up after the weeks where nothing seemed to change.",
    icon: "📸",
    color: "#2ECC71",
  },
  {
    title: "Progress is not linear — learn to read silence",
    body: "There will be 2-week stretches where the mirror looks identical and the scale barely moves. This is not a plateau. This is the body quietly reorganizing — fat cells shrinking, muscle fibers densifying, hormones adjusting. The visual jump that follows a silent period is always larger than expected. Silence is not stalling.",
    icon: "📉",
    color: "#3498DB",
  },
  {
    title: "Loving the current body isn't the same as being satisfied",
    body: "Respecting where you are right now — the discipline you've built in 5 weeks, the knowledge you've gained about protein and cortisol and sleep — is not the same as accepting permanent mediocrity. You can be proud of the progress and still be hungry for more. Both are true simultaneously.",
    icon: "❤️",
    color: "#E74C3C",
  },
  {
    title: "The dream physique is a byproduct",
    body: "What you're actually building is the version of yourself who knows how his body works, who can sleep consistently, eat intentionally, train with purpose, and recover properly. The physique is just visible proof of that person existing. That person is more valuable than the six-pack.",
    icon: "🎯",
    color: "#9B59B6",
  },
  {
    title: "Compare week 5 to week 1 — not to month 6",
    body: "In week 1 you had no pre-workout meal, 95g protein, 3g creatine, sleeping at 2 PM. Today you have a calibrated 2,472 kcal plan, 144g protein, 5g creatine, jogging added, sleep improving. That is a completely different body operating system. Don't measure today against a goal that's 5 months away.",
    icon: "📅",
    color: "#E8A020",
  },
];

const TAB_IDS = ["roadmap", "diet", "rules", "mindset"];

function readViewState() {
  if (typeof window === "undefined") {
    return { tab: "roadmap", expanded: null };
  }

  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  const expanded = params.get("expanded");

  return {
    tab: TAB_IDS.includes(tab) ? tab : "roadmap",
    expanded: expanded || null,
  };
}

function buildShareUrl(tab, expanded) {
  if (typeof window === "undefined") return "";

  const url = new URL(window.location.href);
  url.searchParams.set("tab", tab);

  if (expanded) {
    url.searchParams.set("expanded", expanded);
  } else {
    url.searchParams.delete("expanded");
  }

  return url.toString();
}

export default function Roadmap() {
  const initialView = readViewState();
  const [tab, setTab] = useState(initialView.tab);
  const [expanded, setExpanded] = useState(initialView.expanded);
  const [shareLabel, setShareLabel] = useState("Share link");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);

    if (expanded) {
      url.searchParams.set("expanded", expanded);
    } else {
      url.searchParams.delete("expanded");
    }

    window.history.replaceState({}, "", url.toString());
  }, [tab, expanded]);

  const C = {
    bg: "#0C0C0A",
    surface: "#161614",
    elevated: "#1E1E1C",
    accent: "#E8A020",
    text: "#F0EDE8",
    muted: "#6B6860",
    border: "#262622",
  };

  const card = (extra = {}) => ({
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: 14,
    padding: "14px 16px",
    marginBottom: 10,
    ...extra,
  });

  const tabs = [
    { id: "roadmap", icon: "🗓️", label: "Roadmap" },
    { id: "diet", icon: "🍽️", label: "Diet" },
    { id: "rules", icon: "⭐", label: "Rules" },
    { id: "mindset", icon: "🧠", label: "Mindset" },
  ];

  const handleShare = async () => {
    const url = buildShareUrl(tab, expanded);

    try {
      await navigator.clipboard.writeText(url);
      setShareLabel("Link copied");
      window.setTimeout(() => setShareLabel("Share link"), 1800);
    } catch {
      window.prompt("Copy this shareable link", url);
    }
  };

  const renderRoadmap = () => (
    <div style={{ padding: "12px 14px" }}>
      {/* Hero countdown */}
      <div style={{ ...card(), background: "linear-gradient(135deg, #1C1400 0%, #0C0C00 100%)", border: `1px solid ${C.accent}30`, marginBottom: 16 }}>
        <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 10 }}>YOUR JOURNEY · STARTED MAY 2</div>
        <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 48, fontWeight: 900, color: C.accent, lineHeight: 1 }}>{daysToB}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>days to birthday</div>
          </div>
          <div style={{ borderLeft: `1px solid ${C.border}`, paddingLeft: 20 }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: C.text, lineHeight: 1 }}>{daysSinceStart}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>days in already</div>
          </div>
        </div>
        <div style={{ marginBottom: 6 }}>
          <div style={{ height: 6, background: C.elevated, borderRadius: 3, overflow: "hidden", border: `1px solid ${C.border}` }}>
            <div style={{ height: "100%", width: `${progressPct}%`, background: `linear-gradient(90deg, ${C.accent}88, ${C.accent})`, borderRadius: 3 }} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.muted }}>
          <span>May 2</span>
          <span style={{ color: C.accent, fontWeight: 700 }}>Day {daysSinceStart} · {progressPct}% to birthday</span>
          <span>Jul 3</span>
        </div>
      </div>

      {/* 6 month warning */}
      <div style={{ ...card({ background: "#0A0A14", border: `1px solid #3498DB30` }), marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: "#3498DB", fontWeight: 700, marginBottom: 6 }}>⚡ ON THE "6 YEARS" CLAIM</div>
        <div style={{ fontSize: 12, color: "#9A9590", lineHeight: 1.7 }}>The gym trainer was wrong. The physique in your reference photos is a <strong style={{ color: C.text }}>5–6 month target</strong> — not 6 years. That's the arms AND abs simultaneously. 6 years is competitive bodybuilder territory. Your goal is completely achievable this year.</div>
      </div>

      {/* Phase timeline */}
      {PHASES.map((phase, i) => (
        <div key={phase.id} style={{ display: "flex", gap: 12, marginBottom: 4 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 2 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: phase.color + "20", border: `2px solid ${phase.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: phase.color, fontWeight: 800, flexShrink: 0 }}>
              {i === 0 ? "★" : i}
            </div>
            {i < PHASES.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 20, background: `linear-gradient(180deg, ${phase.color}44, transparent)`, margin: "4px 0" }} />}
          </div>
          <div style={{ ...card({ marginBottom: 12, flex: 1, borderColor: expanded === phase.id ? phase.color + "55" : C.border, cursor: "pointer" }), transition: "border-color 0.2s" }}
            onClick={() => setExpanded(expanded === phase.id ? null : phase.id)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 10, color: phase.color, fontWeight: 700, letterSpacing: "0.1em" }}>{phase.label}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.text, marginTop: 2 }}>{phase.title}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{phase.period}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: phase.color }}>{phase.weight}</div>
                <div style={{ fontSize: 10, color: C.muted }}>{phase.bf}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{expanded === phase.id ? "▲" : "▼"}</div>
              </div>
            </div>
            {expanded === phase.id && (
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
                {phase.bullets.map((b, j) => (
                  <div key={j} style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 12, color: "#C0BDB8", lineHeight: 1.5 }}>
                    <span style={{ color: phase.color, flexShrink: 0 }}>•</span>
                    <span>{b}</span>
                  </div>
                ))}
                <div style={{ marginTop: 10, padding: "9px 12px", background: phase.color + "0f", borderRadius: 8, borderLeft: `3px solid ${phase.color}`, fontSize: 12, color: C.text, fontStyle: "italic", lineHeight: 1.6 }}>
                  "{phase.honest}"
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderDiet = () => (
    <div style={{ padding: "12px 14px" }}>
      {/* Totals bar */}
      <div style={{ ...card({ background: "#0A140A", border: `1px solid #2ECC7130` }), marginBottom: 14 }}>
        <div style={{ fontSize: 10, color: "#2ECC71", fontWeight: 700, letterSpacing: "0.12em", marginBottom: 8 }}>DAILY TOTALS · LOCKED</div>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[
            { l: "KCAL", v: "2,472", c: C.accent },
            { l: "PROTEIN", v: "~144g", c: "#3498DB" },
            { l: "DEFICIT", v: "~371", c: "#2ECC71" },
          ].map(m => (
            <div key={m.l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: m.c }}>{m.v}</div>
              <div style={{ fontSize: 9, color: C.muted }}>{m.l}</div>
            </div>
          ))}
        </div>
      </div>

      {DIET.map((meal, i) => (
        <div key={i} style={{ ...card({ cursor: "pointer", borderColor: expanded === `diet-${i}` ? meal.color + "55" : C.border }), transition: "border-color 0.2s" }}
          onClick={() => setExpanded(expanded === `diet-${i}` ? null : `diet-${i}`)}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 22 }}>{meal.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{meal.label}</span>
                <span style={{ fontSize: 10, color: meal.color, background: meal.color + "15", padding: "2px 7px", borderRadius: 4, border: `1px solid ${meal.color}33` }}>{meal.tag}</span>
              </div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{meal.time}</div>
            </div>
            <span style={{ fontSize: 11, color: C.muted }}>{expanded === `diet-${i}` ? "▲" : "▼"}</span>
          </div>

          {expanded === `diet-${i}` && (
            <div style={{ paddingTop: 10, borderTop: `1px solid ${C.border}` }}>
              {meal.items.map((item, j) => (
                <div key={j} style={{ display: "flex", justifyContent: "space-between", marginBottom: 7, fontSize: 13 }}>
                  <span style={{ color: "#C0BDB8" }}>{item.name}</span>
                  <span style={{ color: meal.color, fontWeight: 700 }}>{item.amount}</span>
                </div>
              ))}
              <div style={{ marginTop: 10, padding: "9px 12px", background: C.elevated, borderRadius: 8, borderLeft: `3px solid ${meal.color}`, fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
                {meal.note}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderRules = () => (
    <div style={{ padding: "12px 14px" }}>
      <div style={{ ...card({ background: "#140A0A", border: `1px solid ${C.accent}30` }), marginBottom: 14 }}>
        <div style={{ fontSize: 12, color: "#9A9590", lineHeight: 1.7 }}>These are the conditions that make everything else work. Breaking them doesn't just affect one day — it affects the entire week around it.</div>
      </div>
      {ASTERISKS.map((a, i) => (
        <div key={i} style={{ ...card({ cursor: "pointer", borderColor: expanded === `rule-${i}` ? a.color + "55" : C.border }), transition: "border-color 0.2s" }}
          onClick={() => setExpanded(expanded === `rule-${i}` ? null : `rule-${i}`)}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: a.color + "15", border: `1px solid ${a.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{a.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text, lineHeight: 1.3 }}>{a.title}</div>
            </div>
            <span style={{ fontSize: 11, color: C.muted }}>{expanded === `rule-${i}` ? "▲" : "▼"}</span>
          </div>
          {expanded === `rule-${i}` && (
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 12, color: "#9A9590", lineHeight: 1.7, marginBottom: 10 }}>{a.body}</div>
              <div style={{ padding: "8px 12px", background: a.color + "10", borderRadius: 8, borderLeft: `3px solid ${a.color}`, fontSize: 12, color: a.color, fontWeight: 700 }}>
                → {a.rule}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderMindset = () => (
    <div style={{ padding: "12px 14px" }}>
      <div style={{ ...card({ background: "#0A0A14", border: `1px solid #3498DB30` }), marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: "#9A9590", lineHeight: 1.8, fontStyle: "italic" }}>
          "The body is what you have had consistently throughout this entire time. If I don't take care of it, that's the worst decision I would take for myself."
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>— Your words. May 2026.</div>
      </div>
      {MINDSET.map((m, i) => (
        <div key={i} style={card()}>
          <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: m.color + "15", border: `1px solid ${m.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{m.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text, lineHeight: 1.4, paddingTop: 2 }}>{m.title}</div>
          </div>
          <div style={{ fontSize: 12, color: "#9A9590", lineHeight: 1.8, borderLeft: `3px solid ${m.color}33`, paddingLeft: 12 }}>{m.body}</div>
        </div>
      ))}

      {/* Final note */}
      <div style={{ ...card({ background: "linear-gradient(135deg, #1C1400, #0C0C00)", border: `1px solid ${C.accent}40`, marginTop: 6 }) }}>
        <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 10 }}>THE BOTTOM LINE</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.8, fontWeight: 500 }}>
          You started this on May 2 with discipline that most people your age don't have. You measured your soya. You sent your milk label. You went jogging before telling anyone to. You corrected your own mistakes before I caught them.
        </div>
        <div style={{ fontSize: 12, color: "#9A9590", lineHeight: 1.8, marginTop: 10 }}>
          The physique is 23 days away from its first checkpoint and 5-6 months away from its final form. Both are real. Both are earned. Show up every day like you have been — and July 3 will look nothing like June 10.
        </div>
      </div>
    </div>
  );

  const content = { roadmap: renderRoadmap, diet: renderDiet, rules: renderRules, mindset: renderMindset };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", maxWidth: 480, margin: "0 auto", paddingBottom: 72 }}>
      <div style={{ background: C.surface, padding: "18px 16px 14px", borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 2 }}>TRANSFORMATION BLUEPRINT · JUNE 10, 2026</div>
            <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.02em" }}>Your Complete Roadmap</div>
          </div>
          <button
            type="button"
            onClick={handleShare}
            style={{
              alignSelf: "center",
              background: `${C.accent}14`,
              color: C.text,
              border: `1px solid ${C.accent}40`,
              borderRadius: 999,
              padding: "8px 11px",
              fontSize: 11,
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            {shareLabel}
          </button>
        </div>
      </div>

      <div>{content[tab]()}</div>

      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "#0C0C0A", borderTop: `1px solid ${C.border}`, display: "flex", zIndex: 100 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "9px 4px 7px", background: "none", border: "none", cursor: "pointer", color: tab === t.id ? C.accent : "#4A4845", fontSize: 9, fontWeight: tab === t.id ? 800 : 500, gap: 3, borderTop: tab === t.id ? `2px solid ${C.accent}` : "2px solid transparent", transition: "color 0.15s" }}>
            <span style={{ fontSize: 19 }}>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
