"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/site/Icon";
import { Lumen } from "@/components/site/Lumen";

// Luke 14:25-33, Berean Standard Bible (the text the app reads in production).
const VERSES: [number, string][] = [
  [25, "Now large crowds were traveling with Jesus, and He turned and said to them,"],
  [26, "“If anyone comes to Me and does not hate his father and mother and wife and children and brothers and sisters—yes, even his own life—he cannot be My disciple."],
  [27, "And whoever does not carry his cross and follow Me cannot be My disciple."],
  [28, "Which of you, wishing to build a tower, does not first sit down and count the cost to see if he has the resources to complete it?"],
  [29, "Otherwise, if he lays the foundation and is unable to finish the work, everyone who sees it will ridicule him,"],
  [30, "saying, ‘This man could not finish what he started to build.’"],
  [31, "Or what king on his way to war with another king will not first sit down and consider whether he can engage with ten thousand men the one coming against him with twenty thousand?"],
  [32, "And if he is unable, he will send a delegation while the other king is still far off, to ask for terms of peace."],
  [33, "In the same way, any one of you who does not give up everything he has cannot be My disciple."],
];

// Which explanation each verse opens (28 to 30 and 31 to 32 are read together).
const GROUP_OF: Record<number, number> = { 25: 25, 26: 26, 27: 27, 28: 28, 29: 28, 30: 28, 31: 31, 32: 31, 33: 33 };

const SAY = "text-base leading-[26px] text-body";
const MONO_SM = "font-mono text-[11px] leading-[14px] tracking-[0.06em]";

function Ref({ children }: { children: ReactNode }) {
  return <span className="text-cyan">{children}</span>;
}

function Answer({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <>
      <p className={`an ${SAY}`} style={{ animationDelay: "0.6s" }}>{children}</p>
      {note && (
        <div className="an flex items-center gap-2 text-[13px] leading-[18px] text-tertiary" style={{ animationDelay: "1.1s" }}>
          <Lumen size={16} glow={false} />
          {note}
        </div>
      )}
    </>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return <span className="rounded px-[3px]" style={{ background: "rgba(110,139,255,0.28)" }}>{children}</span>;
}

function SideBySide() {
  return (
    <>
      <p className={`an ${SAY}`} style={{ animationDelay: "0.6s" }}>Matthew gives the same teaching in plainer words. Put them side by side and Luke’s meaning comes clear.</p>
      <div className="cardin-late flex flex-col gap-3 rounded-[22px] border border-hairline bg-[#1E1E26] p-4 text-blue">
        <div className={`flex items-center gap-[7px] ${MONO_SM}`}><Icon name="columns" size={15} color="#6E8BFF" />SIDE BY SIDE · ONE SAYING, TWO GOSPELS</div>
        <div className="grid grid-cols-2 gap-3.5">
          <div className="fi" style={{ animationDelay: "2.1s" }}>
            <div className="text-sm font-semibold leading-[19px] text-cyan">Luke 14:26</div>
            <p className="mt-1 font-serif text-[15px] leading-[23px] text-body">If anyone comes to Me and does not <Mark>hate</Mark> his father and mother…</p>
          </div>
          <div className="fi border-l border-hairline pl-3.5" style={{ animationDelay: "2.7s" }}>
            <div className="text-sm font-semibold leading-[19px] text-cyan">Matthew 10:37</div>
            <p className="mt-1 font-serif text-[15px] leading-[23px] text-body">Anyone who <Mark>loves</Mark> his father or mother <Mark>more than Me</Mark>…</p>
          </div>
        </div>
        <div className="fi flex items-center justify-between gap-3 border-t border-hairline pt-3" style={{ animationDelay: "3.3s" }}>
          <span className={`${MONO_SM} text-tertiary`}>2 GOSPELS</span>
          <span className="text-[15px] font-semibold text-gold">Read both</span>
        </div>
      </div>
    </>
  );
}

type Explanation = { label: string; text: string; questions: [string, ReactNode][] };

const EXPLAIN: Record<number, Explanation> = {
  25: {
    label: "Explain verse 25",
    text: "Notice when he says this. The crowd is the largest it has been, and that is the moment Jesus turns round and says the hardest thing he has said. He is not trying to keep a crowd. He wants people who know what they are signing up for.",
    questions: [["Where is he going?", <Answer key="a">To Jerusalem. Luke says in <Ref>9:51</Ref> that Jesus set out for it knowing what waited there. Everyone walking behind him is on the road to a cross, and most of them do not know it yet.</Answer>]],
  },
  26: {
    label: "Explain verse 26",
    text: "This is one of the hardest things Jesus says, and he means it to land. In his language, to love one and hate the other was a way of saying which comes first. He is not telling you to despise your family. He is saying that nothing, not even the people you love most, can come before him.",
    questions: [
      ["How does Matthew record it?", <SideBySide key="a" />],
      ["Does hate ever mean love less?", <Answer key="b">Yes. In <Ref>Genesis 29:30–31</Ref> Jacob loves Rachel more than Leah, and the next verse calls Leah hated. That is how the Hebrew puts it, and many translations say unloved. It is the same way of speaking: one is chosen first.</Answer>],
      ["What about me and my dad?", <Answer key="c" note="Lumen remembers what you have told it.">You told me your dad thinks your faith is a phase, and that Sunday lunches have been tense. This verse is not asking you to pull away from him. It is asking who comes first when the two pull apart. You can honour him and still not let his approval decide what you do with Jesus.</Answer>],
    ],
  },
  27: {
    label: "Explain verse 27",
    text: "In that world, a man carrying a cross was walking to his own execution. So this is not about putting up with small annoyances. Jesus is saying that following him means your life is no longer yours to keep hold of.",
    questions: [
      ["Is a hard season my cross?", <Answer key="a">Not quite. Illness, a hard job or a difficult person are real burdens, and God meets you in them. But the cross here is something you take up by choice: saying yes to Jesus when it costs you.</Answer>],
      ["Where else does he say this?", <Answer key="b">In <Ref>Luke 9:23</Ref>, where he adds one word: daily. It is less a single heroic moment and more a choice you make again each morning.</Answer>],
    ],
  },
  28: {
    label: "Explain verses 28 to 30",
    text: "Jesus tells a small story about a man who starts a tower and runs out of money. The point is simple: count the cost before you begin. He would rather you came with your eyes open than came quickly and gave up.",
    questions: [["Is he trying to put people off?", <Answer key="a">No. He is being honest with them, which is a kindness. Someone who has counted the cost is far more likely to still be there when it gets hard.</Answer>]],
  },
  31: {
    label: "Explain verses 31 and 32",
    text: "A second picture. A king with ten thousand men is facing one with twenty thousand, so he sits down and thinks before he marches. Like the builder, he weighs it first. Jesus wants the same honesty from anyone who follows him.",
    questions: [["Who is the other king?", <Answer key="a">Jesus does not say, and Christians read it in more than one way. Some take it simply as a second example of counting the cost. Others hear a warning that it is wiser to make peace with God while you can.</Answer>]],
  },
  33: {
    label: "Explain verse 33",
    text: "Give up everything is as strong as it sounds. The word means to say goodbye to something, to stop treating it as yours. For some people that has meant leaving things behind. For everyone it means holding what you have with an open hand.",
    questions: [["Do I have to sell everything?", <Answer key="a">Jesus asked that of some people, such as the rich ruler in <Ref>Luke 18:22</Ref>. He did not ask it of everyone. What he asks of everyone is that what you own is his to direct.</Answer>]],
  },
};

const BUBBLE = "an max-w-[86%] self-end rounded-[20px] bg-raised px-4 py-2.5 text-base leading-[23px] text-label";

export function ReaderDemo() {
  const [group, setGroup] = useState(26);
  const [question, setQuestion] = useState<number | null>(null);
  const ex = EXPLAIN[group];

  return (
    <div className="mt-8 flex flex-wrap overflow-hidden rounded-[28px] border border-hairline shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] sm:mt-12 sm:rounded-[40px]">
      {/* The page */}
      <div className="relative h-[480px] min-w-0 flex-[1_1_100%] overflow-y-auto bg-[#FBF9F4] text-[#1E1A15] sm:h-[980px] sm:flex-[3_1_440px] sm:overflow-hidden">
        <div className="px-4 pb-10 pt-8 sm:page-fade sm:h-full sm:px-11 sm:pb-0 sm:pt-[52px]">
          <h3 className="text-center text-[34px] font-semibold leading-10 tracking-[-0.03em] sm:text-[44px] sm:leading-[52px]">Luke 14</h3>
          <div className="mt-2 text-center font-mono text-xs leading-4 tracking-[0.06em] text-[#635A4F]">35 VERSES</div>
          <div className="mt-[30px] px-2 text-lg font-semibold leading-[26px]">The Cost of Discipleship</div>
          <div className="mt-3 flex flex-col gap-1 font-serif text-lg leading-[29px]">
            {VERSES.map(([n, text]) => {
              const on = GROUP_OF[n] === group;
              return (
                <button
                  key={n}
                  type="button"
                  aria-pressed={on}
                  onClick={() => { setGroup(GROUP_OF[n]); setQuestion(null); }}
                  className="flex w-full gap-2.5 rounded-[10px] px-2 py-[3px] text-left transition-colors duration-200"
                  style={{ backgroundColor: on ? "rgba(255,200,61,0.36)" : "transparent" }}
                >
                  <span className="w-4 shrink-0 text-right font-sans text-[11px] text-[#635A4F]">{n}</span>
                  <span className="min-w-0 flex-1">{text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lumen beside it */}
      <div className="flex min-h-[600px] min-w-0 flex-[1_1_100%] flex-col border-t border-hairline bg-ground sm:flex-[2_1_360px] sm:border-l sm:border-t-0">
        <div className="flex flex-col items-center gap-1 pb-[18px] pt-[26px]">
          <Lumen size={48} label="Lumen" />
          <span className="text-xs font-medium leading-4 text-secondary">Lumen</span>
        </div>
        <div key={group} className="flex min-h-0 flex-1 flex-col gap-3.5 px-6">
          <div className={BUBBLE}>{ex.label}</div>
          <p className={`an ${SAY}`} style={{ animationDelay: "0.6s" }}>{ex.text}</p>
          <div className="an flex flex-wrap gap-2" style={{ animationDelay: "1.4s" }}>
            {ex.questions.map(([q], j) => (
              <button
                key={q}
                type="button"
                aria-pressed={question === j}
                onClick={() => setQuestion(j)}
                className="min-h-11 rounded-full border border-gold/30 px-4 py-2 text-left text-[15px] font-medium text-gold transition-colors"
                style={{ backgroundColor: question === j ? "rgba(255,200,61,0.24)" : "rgba(255,200,61,0.08)" }}
              >
                {q}
              </button>
            ))}
          </div>
          {question !== null && (
            <div key={question} className="flex flex-col gap-3.5">
              <div className={BUBBLE}>{ex.questions[question][0]}</div>
              {ex.questions[question][1]}
            </div>
          )}
        </div>
        <div className="mx-5 mb-[22px] mt-5 flex h-[54px] items-center justify-between rounded-full border border-hairline bg-surface pl-[22px] pr-[9px] text-base text-tertiary">
          Ask about Luke 14
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-raised"><Icon name="send" size={17} color="#9C9389" /></span>
        </div>
      </div>
    </div>
  );
}
