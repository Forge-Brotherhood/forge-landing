"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/site/Icon";
import { Lumen } from "@/components/site/Lumen";
import { useInView } from "@/components/site/useInView";

const CHIP = "flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full bg-raised pl-2 pr-2.5 text-[13px] leading-4 text-secondary";

function Chip({ icon, hue, children }: { icon: IconName; hue: string; children: ReactNode }) {
  return <span className={CHIP}><Icon name={icon} size={14} color={hue} />{children}</span>;
}

type Find = { sources: [IconName, string, string][] | "lumen"; title: string; text: string; action: string };

// Each find is a connection Lumen made between two things it knows.
const FINDS: Find[] = [
  { sources: [["target", "#FFC83D", "Pray every morning"], ["church", "#FF8F5A", "Your church"]], title: "Your church prays together on Wednesday mornings", text: "You are working on praying each morning. This is at 6:30, before work, and anyone can come.", action: "Talk it over" },
  { sources: [["book", "#9BE34B", "John 12"], ["pen", "#C4BBB0", "Your journal"]], title: "Today’s chapter answers what you wrote on Friday", text: "You asked what it means to follow when it costs something. In John 12, Jesus speaks to that directly.", action: "Start reading" },
  { sources: "lumen", title: "How did the drive home go yesterday?", text: "On Tuesday you said that is where your temper goes first. You were going to try leaving ten minutes earlier.", action: "Answer" },
  { sources: [["say", "#C4BBB0", "Something you said"], ["church", "#FF8F5A", "Your church"]], title: "The food pantry needs drivers this Saturday", text: "You told Lumen you wanted to serve but did not know where to start. This takes two hours and needs no experience.", action: "See what helping would involve" },
  { sources: [["book", "#9BE34B", "Read through John"], ["cal", "#C4BBB0", "Two days missed"]], title: "A lighter plan, so you still finish John", text: "You missed two readings while you were away. Lumen spread them across the next five days, a few minutes more each.", action: "See the new plan" },
];

// Where a card sits by its place in the stack: 0 is on top, 4 has just been dealt away.
const POSE = [
  { transform: "translateY(0px) scale(1)", background: "#171513", opacity: 1 },
  { transform: "translateY(9px) scale(0.93)", background: "#151311", opacity: 1 },
  { transform: "translateY(18px) scale(0.86)", background: "#121010", opacity: 1 },
  { transform: "translateY(22px) scale(0.82)", background: "#121010", opacity: 0 },
  { transform: "translate(-26px, -8px) rotate(-3deg) scale(0.985)", background: "#171513", opacity: 0 },
];

export function FindsDeck() {
  const [top, setTop] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>();

  useEffect(() => {
    if (!auto || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTop((t) => (t + 1) % FINDS.length), 4800);
    return () => clearInterval(timer);
  }, [auto, inView]);

  const deal = (k: number) => { setTop(k); setAuto(false); };

  return (
    <section id="finds" className="mx-auto flex max-w-[1320px] scroll-mt-24 flex-wrap items-center gap-16 px-5 pb-20 sm:px-8 sm:pb-[120px]">
      <div className="min-w-0 flex-[1_1_480px]">
        <div className="rv font-mono text-xs leading-4 tracking-[0.06em] text-gold">HOME, EVERY MORNING</div>
        <h2 className="rv mt-5 text-[clamp(40px,5.6vw,80px)] font-medium leading-[1.02] tracking-[-0.04em] text-label">
          Lumen notices <span className="text-tertiary">what you would have missed.</span>
        </h2>
        <p className="rv mt-6 max-w-[540px] text-xl leading-[31px] text-secondary">
          Lumen works in the background. It learns what you are growing in, what you are reading, and what is happening at your church and in your community, and finds where they connect. Each morning it brings you what will help you grow, one card at a time.
        </p>
      </div>

      <div ref={ref} className="relative z-0 mx-auto min-w-0 max-w-[420px] flex-[1_1_360px]">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[250px] -z-10 -ml-[380px] -mt-[380px] h-[760px] w-[760px] rounded-full bg-[#FF9A34] opacity-[0.15] blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[150px] -z-10 -ml-[180px] -mt-[180px] h-[360px] w-[360px] rounded-full bg-gold opacity-[0.14] blur-[80px]" />

        <div className="pb-[150px] text-center text-[22px] font-medium leading-[29px] tracking-[-0.01em] text-label">
          Good morning<span className="block text-tertiary">Lumen found five things</span>
        </div>
        <div className="relative">
          <div className="peekup absolute left-1/2 top-[-124px] z-0 -ml-[100px]">
            <div className="breathe"><Lumen size={200} eyes="peek" label="Lumen, looking over the cards" /></div>
          </div>
          <div className="relative z-[1] -mx-5 overflow-hidden px-5 pt-4 -mt-4 sm:-mx-11 sm:px-11">
            <div className="relative h-[300px]">
              {FINDS.map((f, n) => {
                const place = (n - top + FINDS.length) % FINDS.length;
                const pose = POSE[place];
                const isTop = place === 0;
                return (
                  <button
                    key={f.title}
                    type="button"
                    onClick={() => deal((top + 1) % FINDS.length)}
                    tabIndex={isTop ? 0 : -1}
                    aria-hidden={!isTop}
                    className="absolute inset-x-0 top-0 h-[280px] origin-bottom rounded-[28px] border border-hairline p-5 text-left"
                    style={{
                      transform: pose.transform,
                      backgroundColor: pose.background,
                      opacity: pose.opacity,
                      zIndex: place === 4 ? 6 : 5 - place,
                      pointerEvents: isTop ? "auto" : "none",
                      transition: "transform 0.6s cubic-bezier(.2,.9,.25,1.08), opacity 0.3s ease, background-color 0.45s ease",
                    }}
                  >
                    <span className="flex h-full flex-col gap-3 transition-opacity duration-[400ms]" style={{ opacity: isTop ? 1 : 0 }}>
                      <span className="flex flex-wrap items-center">
                        {f.sources === "lumen" ? (
                          <span className={`${CHIP} pl-[7px]`}><Lumen size={15} glow={false} />A question from Lumen</span>
                        ) : (
                          <>
                            <Chip icon={f.sources[0][0]} hue={f.sources[0][1]}>{f.sources[0][2]}</Chip>
                            <span aria-hidden="true" className="block h-0.5 bg-muted transition-[width] delay-[350ms] duration-500" style={{ width: isTop ? 16 : 0 }} />
                            <Chip icon={f.sources[1][0]} hue={f.sources[1][1]}>{f.sources[1][2]}</Chip>
                          </>
                        )}
                      </span>
                      <span className="text-xl font-semibold leading-[26px] tracking-[-0.01em] text-label">{f.title}</span>
                      <span className="flex-1 text-[15px] leading-[22px] text-secondary">{f.text}</span>
                      <span className="flex items-center justify-end gap-1.5 text-[15px] font-medium leading-5 text-gold">{f.action}<Icon name="chev" size={15} color="#FFC83D" /></span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex justify-center pt-3.5">
          {FINDS.map((f, n) => (
            <button key={f.title} type="button" aria-label={`Show find ${n + 1} of ${FINDS.length}`} onClick={() => deal(n)} className="flex h-11 w-6 items-center justify-center">
              <span className="h-1.5 rounded-full transition-all duration-[400ms]" style={{ width: n === top ? 18 : 6, backgroundColor: n === top ? "#FFC83D" : "#4A443D" }} />
            </button>
          ))}
        </div>
        <div className="text-center text-[13px] leading-[18px] text-tertiary">Tap the card for the next one</div>
      </div>
    </section>
  );
}
