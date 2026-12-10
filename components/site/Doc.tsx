import type { ReactNode } from "react";
import { Header } from "@/components/Header";

// Shared parts for the site's document pages (Privacy, Terms): a hero, a sticky "On this page"
// list at desktop width, and sections divided by hairlines.

export type DocSection = { id: string; title: string; body: ReactNode };

export function DocPage({ label, title, intro, updated, sections }: { label: string; title: string; intro: ReactNode; updated?: string; sections: DocSection[] }) {
  return (
    <div className="overflow-x-clip bg-ground text-body">
      <Header />
      <PageHero label={label} title={title} intro={intro} note={updated && `Last updated: ${updated}`} />
      <div className="mx-auto flex max-w-[1200px] gap-16 px-5 pb-24 sm:px-8 sm:pb-32">
        <nav aria-label="On this page" className="hidden w-[240px] shrink-0 lg:block">
          <div className="sticky top-8">
            <div className="pb-3 font-mono text-[11px] leading-[14px] tracking-[0.06em] text-tertiary">ON THIS PAGE</div>
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="block py-[7px] text-[15px] leading-5 text-secondary transition-colors hover:text-label">
                {s.title}
              </a>
            ))}
          </div>
        </nav>
        <div className="min-w-0 max-w-[720px] flex-1">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-hairline py-10 first:border-t-0 first:pt-0">
              <h2 className="mb-5 text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-label sm:text-[30px]">{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PageHero({ label, title, intro, note }: { label: string; title: string; intro: ReactNode; note?: string | false }) {
  return (
    <header className="relative mx-auto max-w-[1200px] px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-260px] -z-0 h-[480px] w-[900px] -ml-[450px] rounded-full bg-[radial-gradient(closest-side,rgba(255,154,52,0.14),rgba(255,154,52,0))]" />
      <div className="relative">
        <div className="font-mono text-xs leading-4 tracking-[0.06em] text-secondary">{label}</div>
        <h1 className="mt-5 text-[clamp(40px,6vw,76px)] font-medium leading-[1.02] tracking-[-0.04em] text-label">{title}</h1>
        <p className="mt-5 max-w-[620px] text-lg leading-7 text-secondary sm:text-xl sm:leading-[31px]">{intro}</p>
        {note && <p className="mt-5 text-sm text-tertiary">{note}</p>}
      </div>
    </header>
  );
}

export function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mb-4 text-[17px] leading-7 text-secondary last:mb-0 [&_strong]:font-semibold [&_strong]:text-label ${className}`}>{children}</p>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 mt-8 text-lg font-semibold leading-6 text-label first:mt-0">{children}</h3>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-6 flex flex-col gap-2.5 last:mb-0">
      {items.map((item, k) => (
        <li key={k} className="relative pl-5 text-[17px] leading-7 text-secondary before:absolute before:left-1 before:top-[11px] before:h-1.5 before:w-1.5 before:rounded-full before:bg-muted [&_strong]:font-semibold [&_strong]:text-label">
          {item}
        </li>
      ))}
    </ul>
  );
}

// A quiet aside. `lead` is for a statement that should stand out, set larger.
export function Note({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return (
    <div className={`mb-6 rounded-[20px] border border-hairline bg-surface p-5 last:mb-0 [&_strong]:font-semibold [&_strong]:text-label ${lead ? "text-xl font-medium leading-[30px] text-label" : "text-[15px] leading-6 text-secondary"}`}>
      {children}
    </div>
  );
}

export function Mail({ address }: { address: string }) {
  return <a href={`mailto:${address}`} className="text-cyan transition-colors hover:text-[#8FE7FF]">{address}</a>;
}
