"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { Icon, type IconName } from "@/components/site/Icon";
import { Lumen } from "@/components/site/Lumen";
import { useInView } from "@/components/site/useInView";

const MONO = "font-mono text-xs leading-4 tracking-[0.06em]";
const MONO_SM = "font-mono text-[11px] leading-[14px] tracking-[0.06em]";

type Kind = { name: string; caps: string; icon: IconName; hue: string; head: string; text: string };

const KINDS: Kind[] = [
  { name: "Maps", caps: "MAPS", icon: "map", hue: "#9BE34B", head: "Follow the journey", text: "Lumen draws the route stop by stop, so you can see how far Paul walked and why each town mattered." },
  { name: "Cross-references", caps: "CROSS-REFERENCES", icon: "link", hue: "#3DD6FF", head: "Bring what is on your mind", text: "Lumen finds the passages that speak to what you are facing and lets you read each one in place." },
  { name: "Word study", caps: "WORD STUDY", icon: "word", hue: "#FF5CC8", head: "Hear what translation hides", text: "Some things do not come through in English. Lumen shows you the word underneath, in plain language. No Greek or Hebrew needed." },
  { name: "Timeline", caps: "TIMELINE", icon: "time", hue: "#B07CFF", head: "Keep the story in order", text: "When the days or the kings run together, a timeline shows what came first and where your chapter sits." },
  { name: "Context", caps: "CONTEXT", icon: "context", hue: "#FF8F5A", head: "Know who it was written to", text: "A verse can mean more once you know who first heard it. Lumen gives you the setting in a few plain sentences." },
];

const STEP_MS = 10000;

function Fi({ delay, className = "", children }: { delay: number; className?: string; children: ReactNode }) {
  return <div className={`fi ${className}`} style={{ animationDelay: `${delay}s` }}>{children}</div>;
}

// Positions on the atlas render (600 x 480 CSS px), from MapLibre's own projection.
const PX = {
  antioch: [546.1, 284.9], seleucia: [524.4, 296.7], salamis: [342.5, 400.4], paphos: [209.1, 446.3], perga: [69.4, 203.1],
  attalia: [55.9, 210.9], pisidian: [99.8, 51.5], iconium: [216.2, 100.5], lystra: [201.9, 133.3], derbe: [294.2, 159.3],
} as const;
type Place = keyof typeof PX;
const at = (k: Place) => PX[k].join(",");
// [place, label, appears at (s), label dx, label dy, anchor]
const STOPS: [Place, string, number, number, number, "start" | "end"][] = [
  ["antioch", "Antioch", 3.0, -14, -14, "end"], ["salamis", "Salamis", 3.76, 14, -6, "start"], ["paphos", "Paphos", 4.19, -14, 10, "end"],
  ["perga", "Perga", 5.12, 16, -8, "start"], ["pisidian", "Pisidian Antioch", 5.6, 16, 8, "start"], ["iconium", "Iconium", 5.99, 16, 6, "start"],
  ["lystra", "Lystra", 6.1, -16, 10, "end"], ["derbe", "Derbe", 6.4, 16, 8, "start"],
];
const OUT = `M${at("antioch")} L${at("seleucia")} Q440,360 ${at("salamis")} L${at("paphos")} Q90,400 ${at("perga")} L${at("pisidian")} L${at("iconium")} L${at("lystra")} L${at("derbe")}`;
const BACK = `M${at("derbe")} L${at("lystra")} L${at("iconium")} L${at("pisidian")} L${at("perga")} L${at("attalia")} Q300,400 ${at("seleucia")} L${at("antioch")}`;

function JourneyMap() {
  return (
    <div className="fi relative overflow-hidden rounded-[14px]" style={{ animationDelay: "2.6s" }}>
      {/* The app's own atlas (night style), rendered from its bundled tiles. */}
      <Image src="/site/paul-first-journey-atlas.jpg" alt="" width={1200} height={960} className="block h-auto w-full" sizes="(max-width: 640px) 90vw, 330px" />
      <svg viewBox="0 0 600 480" role="img" aria-label="Map of Paul’s first journey: from Antioch to Cyprus, then inland to Pisidian Antioch, Iconium, Lystra and Derbe, and back" className="absolute inset-0 h-full w-full">
        <text x="430" y="112" className="font-mono" fontSize="14" letterSpacing="2.4" fill="#C4BBB0" fillOpacity="0.7">GALATIA</text>
        <text x="250" y="372" className="font-mono" fontSize="14" letterSpacing="2.4" fill="#C4BBB0" fillOpacity="0.7">CYPRUS</text>
        <path className="trace2" d={BACK} pathLength={1} fill="none" stroke="#9BE34B" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path className="trace" d={OUT} pathLength={1} fill="none" stroke="#9BE34B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        {STOPS.map(([k, name, t, dx, dy, anchor]) => {
          const [x, y] = PX[k];
          return (
            <g key={k}>
              <circle className="mpop" cx={x} cy={y} r="15" fill="#9BE34B" fillOpacity="0.24" style={{ animationDelay: `${t}s` }} />
              <circle className="mpop" cx={x} cy={y} r="7" fill="#9BE34B" style={{ animationDelay: `${t}s` }} />
              <text className="fi font-sans" x={x + dx} y={y + dy} textAnchor={anchor} fontSize="23" fontWeight="500" fill="#F6F1EA"
                stroke="#0E0D0C" strokeOpacity="0.75" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" style={{ animationDelay: `${t + 0.1}s` }}>
                {name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const QUOTE = "mt-[3px] font-serif text-[15px] leading-[23px] text-body";
const REF = "text-sm font-semibold leading-[19px] text-cyan";
const GREEK = "font-serif text-[26px] leading-8 text-label";
const STOP = "flex items-baseline gap-2.5 text-[15px] leading-[22px] text-body";

function Day({ d, children }: { d: string; children: ReactNode }) {
  return <><span className={`w-[34px] shrink-0 ${MONO_SM} text-violet`}>{d}</span><span className="min-w-0 flex-1">{children}</span></>;
}

type Demo = { ask: string; says: string; label: string; wash: string; body: ReactNode; source: string; action: string; end: number };

const DEMOS: Demo[] = [
  {
    ask: "Where did Paul go on his first missionary journey?",
    says: "He set out from Antioch with Barnabas, sailed to Cyprus, then walked inland across what is now Turkey. Here is the route as Acts tells it.",
    label: "MAP · PAUL’S FIRST JOURNEY", wash: "#222517", source: "ACTS 13–14", action: "Open map", end: 7.4,
    body: <><JourneyMap /><Fi delay={7.0} className="text-sm leading-5 text-secondary">Antioch · Cyprus · Perga · Iconium · Lystra · Derbe</Fi></>,
  },
  {
    ask: "I’m anxious about money this month. Where does the Bible speak to that?",
    says: "That is a heavy thing to carry. Start with Jesus’s own words, then Paul, who wrote his from prison.",
    label: "CROSS-REFERENCES · WORRY", wash: "#1A2426", source: "2 PASSAGES", action: "Read both", end: 4.2,
    body: (
      <>
        <Fi delay={2.8}><div className={REF}>Matthew 6:26</div><p className={QUOTE}>Look at the birds of the air… your heavenly Father feeds them. Are you not much more valuable than they?</p></Fi>
        <Fi delay={3.5} className="border-t border-hairline pt-3"><div className={REF}>Philippians 4:6</div><p className={QUOTE}>Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God.</p></Fi>
      </>
    ),
  },
  {
    ask: "Why does Jesus ask Peter “do you love me” three times?",
    says: "Peter denied him three times, so three times Jesus lets him say it again. There is also something English hides: John uses two words for love here.",
    label: "WORD STUDY · LOVE IN JOHN 21", wash: "#2A1B21", source: "GREEK", action: "See both in John 21", end: 4.2,
    body: (
      <>
        <Fi delay={2.8}><div className={GREEK}>ἀγαπάω <span className="text-[15px] italic text-secondary">agapaō</span></div><p className="mt-0.5 text-sm leading-[21px] text-secondary">The word Jesus uses the first two times he asks.</p></Fi>
        <Fi delay={3.5} className="border-t border-hairline pt-3"><div className={GREEK}>φιλέω <span className="text-[15px] italic text-secondary">phileō</span></div><p className="mt-0.5 text-sm leading-[21px] text-secondary">The word Peter answers with each time. The third time, Jesus uses it too.</p></Fi>
      </>
    ),
  },
  {
    ask: "What happened between Palm Sunday and the cross?",
    says: "It is a single week, and the Gospels slow right down for it. Here it is day by day.",
    label: "TIMELINE · THE LAST WEEK", wash: "#231D26", source: "MARK 11 TO 16", action: "Open timeline", end: 4.9,
    body: (
      <>
        <Fi delay={2.8} className={STOP}><Day d="SUN">Jesus rides into Jerusalem</Day></Fi>
        <Fi delay={3.2} className={STOP}><Day d="MON">He clears the temple</Day></Fi>
        <Fi delay={3.6} className={STOP}><Day d="THU">The last supper, then Gethsemane</Day></Fi>
        <Fi delay={4.0} className={STOP}><Day d="FRI">The cross</Day></Fi>
        <Fi delay={4.4} className={STOP}><Day d="SUN">The empty tomb</Day></Fi>
      </>
    ),
  },
  {
    ask: "Everyone quotes Jeremiah 29:11. Who was it written to?",
    says: "It comes from a letter to people who had lost everything. Knowing that makes the promise weigh more.",
    label: "CONTEXT · JEREMIAH 29", wash: "#2A1F19", source: "JEREMIAH 29:1–14", action: "Read the letter", end: 4.2,
    body: (
      <>
        <Fi delay={2.8} className="text-[15px] leading-[23px] text-body">Jeremiah is writing to the exiles in Babylon. He tells them to build houses and plant gardens, because they will be there seventy years.</Fi>
        <Fi delay={3.5} className="border-t border-hairline pt-3 text-[15px] leading-[23px] text-body">The promise of a future and a hope is given to people who are told to wait.</Fi>
      </>
    ),
  },
];

function Conversation({ n }: { n: number }) {
  const d = DEMOS[n];
  const k = KINDS[n];
  return (
    <div className="flex flex-col gap-3.5">
      <div className="an max-w-[86%] self-end rounded-[20px] bg-raised px-4 py-2.5 text-base leading-[23px] text-label">{d.ask}</div>
      <p className="an text-base leading-[25px] text-body" style={{ animationDelay: "0.9s" }}>{d.says}</p>
      <div className="cardin flex flex-col gap-3 rounded-[22px] border border-hairline p-4" style={{ background: d.wash, color: k.hue }}>
        <div className={`flex items-center gap-[7px] ${MONO_SM}`}><Icon name={k.icon} size={15} color={k.hue} />{d.label}</div>
        {d.body}
        <Fi delay={d.end} className="flex items-center justify-between gap-3 border-t border-hairline pt-3">
          <span className={`${MONO_SM} text-tertiary`}>{d.source}</span>
          <span className="text-[15px] font-semibold text-gold">{d.action}</span>
        </Fi>
      </div>
    </div>
  );
}

export function CardShowcase() {
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);
  const [run, setRun] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);

  useEffect(() => {
    if (!auto || !inView) return;
    const timer = setTimeout(() => setSel((s) => (s + 1) % KINDS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [auto, sel, inView]);

  const pick = (n: number) => {
    setAuto(false);
    if (n === sel) setRun((r) => r + 1); // tapping the current card again replays it
    else setSel(n);
  };

  const kind = KINDS[sel];

  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] border border-hairline bg-deep px-4 pb-7 pt-6 sm:rounded-[40px] sm:px-14 sm:pb-14 sm:pt-10">
      <div role="group" aria-label="Card kinds" className="relative grid grid-cols-5 gap-2 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-4">
        {KINDS.map((k, n) => (
          <button
            key={k.name}
            type="button"
            onClick={() => pick(n)}
            aria-pressed={sel === n}
            aria-label={k.name}
            className="flex min-w-0 flex-col gap-3 pt-1.5 text-left text-[15px] font-medium leading-[22px] transition-colors duration-300 sm:flex-[1_1_150px]"
            style={{ color: sel === n ? "#F6F1EA" : "#9C9389" }}
          >
            <span className="flex min-h-8 items-center justify-center gap-2 whitespace-nowrap sm:min-h-7 sm:justify-start">
              <Icon name={k.icon} size={18} color={k.hue} />
              <span className="hidden sm:inline">{k.name}</span>
            </span>
            <span className="block h-[3px] overflow-hidden rounded-sm bg-hairline">
              {sel === n && auto && seen && <span key={`${sel}-${run}`} className="prog block h-[3px] rounded-sm" style={{ background: k.hue, animationPlayState: inView ? "running" : "paused" }} />}
              {(n < sel || (sel === n && !auto)) && <span className="block h-[3px] rounded-sm" style={{ background: k.hue }} />}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-5 sm:mt-12 sm:gap-x-12 sm:gap-y-14">
        <div className="relative flex min-w-0 max-w-[560px] flex-[1_1_400px] flex-col">
          <h2 className="text-[19px] font-medium leading-[26px] text-secondary">Answers you can see</h2>
          <div key={sel} className="an pt-3 sm:min-h-[300px] sm:pt-9">
            <div className={`flex items-center gap-2 ${MONO}`} style={{ color: kind.hue }}><Icon name={kind.icon} size={16} color={kind.hue} />{kind.caps}</div>
            <h3 className="mt-3 text-[28px] font-medium leading-[1.04] tracking-[-0.03em] text-label sm:mt-[18px] sm:text-[clamp(34px,3.8vw,52px)]">{kind.head}</h3>
            <p className="mt-2.5 max-w-[440px] text-base leading-[25px] text-secondary sm:mt-[18px] sm:text-[19px] sm:leading-[30px]">{kind.text}</p>
          </div>
          <div className="hidden pt-5 sm:block">
            <button type="button" onClick={() => { setAuto(false); setRun((r) => r + 1); }} className="min-h-11 px-1 text-[15px] font-medium text-tertiary">Play it again</button>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-[1_1_100%] flex-col items-center sm:flex-[0_1_384px]">
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 -ml-[310px] -mt-[310px] hidden h-[620px] w-[620px] rounded-full opacity-[0.16] blur-[110px] transition-colors duration-500 sm:block" style={{ backgroundColor: kind.hue }} />
          <div className="relative flex min-h-[660px] w-full flex-col overflow-hidden rounded-[24px] border border-hairline bg-ground sm:h-[790px] sm:min-h-0 sm:w-[384px] sm:max-w-full sm:rounded-[56px] sm:border-8 sm:border-raised sm:shadow-[0_0_0_1px_#2B2723,0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="flex flex-col items-center gap-1 pb-3 pt-4 sm:pb-4 sm:pt-[26px]">
              <Lumen label="Lumen" className="!h-9 !w-9 sm:!h-[46px] sm:!w-[46px]" />
              <span className="text-xs font-medium leading-4 text-secondary">Lumen</span>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden px-4 pb-5 sm:px-[18px] sm:pb-0">
              {seen && <Conversation key={`${sel}-${run}`} n={sel} />}
            </div>
            <div className="mx-3.5 mb-[18px] hidden h-[52px] items-center justify-between rounded-full border border-hairline bg-surface pl-5 pr-2 text-base text-tertiary sm:flex">
              Message Lumen
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-raised"><Icon name="send" size={17} color="#9C9389" /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
