import { Header } from "@/components/Header";
import { Icon, type IconName } from "@/components/site/Icon";
import { Lumen } from "@/components/site/Lumen";
import { ReaderDemo } from "@/components/site/ReaderDemo";
import { FindsDeck } from "@/components/site/FindsDeck";
import { CardShowcase } from "@/components/site/CardShowcase";
import { PlusPlans } from "@/components/site/PlusPlans";
import { APP_STORE_URL } from "@/lib/site";

const MONO = "font-mono text-xs leading-4 tracking-[0.06em]";
const MONO_SM = "font-mono text-[11px] leading-[14px] tracking-[0.06em]";
const WRAP = "mx-auto max-w-[1200px] px-5 sm:px-8";
const H2 = "text-[clamp(32px,3.6vw,48px)] font-medium leading-[1.08] tracking-[-0.03em] text-label";

export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-ground text-body">
      <Header overlay />
      <Hero />
      <Reader />
      <FindsDeck />
      <section id="cards" className={`${WRAP} scroll-mt-24 pb-20 sm:pb-[120px]`}>
        <CardShowcase />
      </section>
      <Week />
      <Privacy />
      <section id="plus" className={`${WRAP} scroll-mt-24 pb-20 sm:pb-[120px]`}>
        <PlusPlans />
      </section>
      <Closing />
    </div>
  );
}

function Hero() {
  return (
    <header
      id="top"
      className="relative flex flex-col overflow-hidden bg-[linear-gradient(180deg,#FFE58C_0%,#FFC83D_44%,#FF9A34_82%,#FF7F3A_100%)] text-ink sm:min-h-[1000px]"
    >
      <div className="relative z-[1] flex flex-col items-center px-5 pt-[130px] text-center sm:px-8 sm:pt-[146px]">
        <div className={`an ${MONO} text-[#51400F]`}>A BIBLE WITH A GUIDE IN IT</div>
        <h1 className="an mt-5 text-[clamp(40px,8.4vw,128px)] font-semibold leading-[0.96] tracking-[-0.05em]" style={{ animationDelay: "0.08s" }}>
          <span className="block">Understand the Bible.</span>
          <span className="block">Grow closer to God.</span>
        </h1>
        <p className="an mt-7 max-w-[680px] text-[19px] font-medium leading-[30px] text-[#2B241C] sm:text-[21px] sm:leading-8" style={{ animationDelay: "0.16s" }}>
          Forge is a Bible with Lumen in it, a guide who explains what you read, knows what you are working on, and connects it to your church and your week.
        </p>
        <a href={APP_STORE_URL} className="an mt-9 inline-flex h-[60px] items-center rounded-full bg-ink px-8 text-lg font-semibold text-[#FFF6DC]" style={{ animationDelay: "0.24s" }}>
          Get Forge for iPhone
        </a>
        <div className="an mt-3.5 text-sm font-medium text-[#3D3210]" style={{ animationDelay: "0.3s" }}>
          Free to download. iPhone and iPad.
        </div>
      </div>
      <div className="min-h-[200px] flex-1 sm:min-h-[330px]" />
      <div className="rise absolute bottom-[-130px] left-1/2 -ml-[150px] sm:bottom-[-250px] sm:-ml-[280px]">
        <div className="breathe">
          <Lumen eyes="up" glow={false} golden label="Lumen, looking up" className="!h-[300px] !w-[300px] sm:!h-[560px] sm:!w-[560px]" />
        </div>
      </div>
    </header>
  );
}

const PROOFS: [IconName, string, string][] = [
  ["book", "Starts from the text", "Answers come from the passage you are reading."],
  ["person", "Knows your story", "What you have shared shapes the answer."],
  ["link", "Shows its sources", "Every verse it mentions is a link you can check."],
  ["split", "Honest about debates", "Where Christians differ, Lumen says so."],
];

function Reader() {
  return (
    <section id="reader" className={`${WRAP} scroll-mt-24 pb-20 pt-16 sm:pb-[120px] sm:pt-[104px]`}>
      <div className="flex flex-col items-center text-center">
        <div className={`rv ${MONO} text-secondary`}>THE BIBLE, WITH LUMEN BESIDE IT</div>
        <h2 className="rv mt-[18px] max-w-[820px] text-[clamp(34px,4.2vw,60px)] font-medium leading-[1.04] tracking-[-0.03em] text-label">Read a verse. Ask what it means.</h2>
        <p className="rv mt-[18px] max-w-[600px] text-[19px] leading-[30px] text-secondary">
          Tap any verse, even a hard one, and Lumen explains it in plain language. Then ask what you really want to know.
        </p>
      </div>
      <ReaderDemo />
      <div className="rv mt-10 flex flex-wrap gap-x-8 gap-y-7">
        {PROOFS.map(([icon, title, text]) => (
          <div key={title} className="min-w-0 flex-[1_1_220px] border-t border-hairline pt-[18px]">
            <div className="flex items-center gap-2.5 text-[17px] font-semibold leading-6 text-label">
              <Icon name={icon} size={19} color="#C4BBB0" />
              {title}
            </div>
            <p className="mt-2 text-[15px] leading-[23px] text-secondary">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Done() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-label="Done" className="shrink-0">
      <circle cx="12" cy="12" r="10.25" fill="#F6F1EA" />
      <path d="M7.5 12.5 l3 3 l6 -6.5" stroke="#17130F" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Todo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-label="Not yet" className="shrink-0">
      <circle cx="12" cy="12" r="10.25" stroke="#6B6359" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function WeekCard({ label, hue, wash, icon, title, text, children }: { label: string; hue: string; wash: string; icon: IconName; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="rv flex min-w-0 flex-[1_1_460px] flex-col rounded-[28px] border border-hairline bg-surface p-[22px] sm:p-7">
      <div className={`flex items-center gap-3 ${MONO}`} style={{ color: hue }}>
        <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: wash }}>
          <Icon name={icon} size={20} color={hue} />
        </span>
        {label}
      </div>
      <h3 className="mt-[22px] text-2xl font-semibold leading-[30px] tracking-[-0.015em] text-label">{title}</h3>
      <p className="mt-2.5 flex-1 text-base leading-[25px] text-secondary">{text}</p>
      <div className="mt-6 rounded-[20px] border border-hairline bg-deep p-[18px]">{children}</div>
    </div>
  );
}

function ChurchRow({ day, text, last = false }: { day: string; text: string; last?: boolean }) {
  return (
    <div className={`flex min-h-10 items-baseline gap-3 py-[9px] text-base leading-[22px] text-body ${last ? "" : "border-b border-hairline"}`}>
      <span className={`w-[34px] shrink-0 ${MONO_SM} text-coral`}>{day}</span>
      <span className="min-w-0 flex-1">{text}</span>
    </div>
  );
}

function Week() {
  const step = "flex min-h-10 items-center gap-3 text-base leading-[22px] text-body";
  return (
    <section id="day" className={`${WRAP} scroll-mt-24 pb-20 sm:pb-[120px]`}>
      <h2 className={`rv ${H2}`}>Lumen stays with you through the week</h2>
      <p className="rv mt-4 max-w-[600px] text-lg leading-7 text-secondary">It keeps your goals, your reading, your church and your own reflections together, and keeps them moving.</p>
      <div className="mt-12 flex flex-wrap gap-5">
        <WeekCard label="GOALS" hue="#FFC83D" wash="rgba(255,200,61,0.10)" icon="target" title="A path you build together"
          text="Tell Lumen what you want to grow in. It breaks it into steps, checks in when you asked it to, and adjusts when life gets in the way.">
          <div className={`${MONO_SM} pb-2 text-tertiary`}>GOAL · LEARN TO PRAY</div>
          <div className={step}><Done />Read John 17</div>
          <div className={`${step} border-t border-hairline`}><Todo /><span className="flex-1">Pray each morning</span><span className="text-[13px] text-tertiary">5 of 7 days</span></div>
          <div className={`${step} border-t border-hairline`}><Todo /><span className="flex-1">Wednesday prayer at church</span><span className="text-[13px] text-coral">From your church</span></div>
        </WeekCard>
        <WeekCard label="YOUR CHURCH" hue="#FF8F5A" wash="rgba(255,143,90,0.10)" icon="church" title="It knows what is happening at your church"
          text="Choose your home church and Lumen reads what the church itself publishes. It points you toward your people, never away from them.">
          <div className={`${MONO_SM} pb-1 text-tertiary`}>THIS WEEK · YOUR CHURCH</div>
          <ChurchRow day="WED" text="Morning prayer, 6:30" />
          <ChurchRow day="SAT" text="The food pantry needs drivers" />
          <ChurchRow day="SUN" text="Services at 9:00 and 11:00" last />
        </WeekCard>
        <WeekCard label="READING PLANS" hue="#9BE34B" wash="rgba(155,227,75,0.10)" icon="book" title="Every reading starts with a word from Lumen"
          text="Read one book or the whole Bible at your pace. Each day opens with a short lead-in that picks up where you left off.">
          <div className={`flex items-center gap-2 ${MONO_SM} text-tertiary`}><Lumen size={18} glow={false} />JOHN 12 · DAY 12 OF 21</div>
          <p className="mt-2.5 text-base leading-[25px] text-body">
            On Friday you wrote that you keep asking God to work on your timeline. Today Mary does the opposite: she pours out her most costly thing before anyone asks. As you read, notice who holds back and who gives everything.
          </p>
          <span role="img" aria-label="Chapter 12 of 21" className="mt-4 block h-1 rounded-sm bg-hairline"><span className="block h-1 w-[57%] rounded-sm bg-lime" /></span>
          <div className="flex items-center justify-end gap-1.5 pt-3.5 text-[15px] font-medium text-gold">Start reading<Icon name="chev" size={15} color="#FFC83D" /></div>
        </WeekCard>
        <WeekCard label="JOURNAL" hue="#C4BBB0" wash="#1F1C19" icon="pen" title="Keep what you are learning"
          text="After a reading, Lumen helps you reflect and drafts an entry from what you said. Edit it and keep it.">
          <div className={`${MONO_SM} text-tertiary`}>FRIDAY · AFTER JOHN 11</div>
          <p className="mt-2.5 text-base leading-[25px] text-body">I keep asking God to fix things on my timeline. Martha did too, and Jesus met her anyway.</p>
          <div className="flex items-center justify-between gap-3 pt-3.5 text-[13px] leading-[18px] text-tertiary">
            <span>Drafted from your conversation</span>
            <span className="flex items-center gap-1.5 text-secondary"><Icon name="lock" size={14} color="#C4BBB0" />Private</span>
          </div>
        </WeekCard>
      </div>
    </section>
  );
}

const PRIVACY: [IconName, string, string][] = [
  ["lock", "Encrypted on your phone", "Your notes, highlights, journal and conversations are encrypted on your phone before they are saved. The key stays on your devices."],
  ["file", "A small working file for your mornings", "To find things for you while you are away, Lumen keeps a short file of your goals and recent work. It is encrypted too, and opened only while Lumen runs."],
  ["phone", "Keep a goal to yourself", "Any goal can be kept on your phone only."],
];

function Privacy() {
  return (
    <section id="privacy" className={`${WRAP} flex scroll-mt-24 flex-wrap items-start justify-between gap-x-16 gap-y-10 pb-20 sm:pb-[120px]`}>
      <div className="rv min-w-0 max-w-[460px] flex-[1_1_360px]">
        <div className={`flex items-center gap-2 ${MONO} text-secondary`}><Icon name="lock" size={16} color="#C4BBB0" />PRIVATE</div>
        <h2 className={`${H2} mt-[18px]`}>What you tell Lumen stays yours</h2>
        <p className="mb-2 mt-4 text-lg leading-7 text-secondary">A guide is only useful if you can be honest with it. Forge is built so that you can.</p>
        <a href="/privacy" className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-label">
          Read exactly what leaves your phone<Icon name="chev" size={15} color="#F6F1EA" />
        </a>
      </div>
      <div className="rv min-w-0 max-w-[600px] flex-[1_1_480px] rounded-[28px] border border-hairline bg-surface px-5 py-1 sm:px-7 sm:py-1.5">
        {PRIVACY.map(([icon, title, text], k) => (
          <div key={title} className={`flex gap-4 py-[22px] ${k < PRIVACY.length - 1 ? "border-b border-hairline" : ""}`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-raised"><Icon name={icon} size={20} color="#F6F1EA" /></span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[19px] font-semibold leading-[26px] text-label">{title}</h3>
              <p className="mt-1.5 text-base leading-[25px] text-secondary">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section id="get" className="relative flex flex-col items-center overflow-hidden border-t border-hairline px-5 pb-[100px] pt-[88px] text-center sm:px-8 sm:pb-[140px] sm:pt-[120px]">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-1/2 h-[420px] w-[960px] -ml-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(255,154,52,0.2),rgba(255,154,52,0))]" />
      <div className="rv relative">
        <div className="breathe"><Lumen size={76} label="Lumen" /></div>
      </div>
      <h2 className="rv relative mt-8 max-w-[1000px] text-balance text-[clamp(40px,5.6vw,80px)] font-medium leading-none tracking-[-0.045em] text-label">Grow closer to God, every day</h2>
      <p className="rv relative mt-6 max-w-[560px] text-lg leading-[29px] text-secondary sm:text-xl sm:leading-[31px]">
        Understand what you read. Keep growing in what matters to you. Stay close to your church and the people around you.
      </p>
      <a href={APP_STORE_URL} className="rv relative mt-9 inline-flex h-14 items-center rounded-full bg-label px-7 text-[17px] font-semibold text-ink">Get Forge for iPhone</a>
      <div className="relative mt-3.5 text-sm text-tertiary">Free to download. iPhone and iPad.</div>
    </section>
  );
}
