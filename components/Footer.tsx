import Link from "next/link";
import { Lumen } from "@/components/site/Lumen";

const COLUMNS = [
  ["Forge", [["/#reader", "The Bible"], ["/#finds", "Lumen"], ["/#cards", "Study cards"], ["/#day", "Your week"], ["/#plus", "Forge Plus"]]],
  ["Help", [["/support", "Support"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
] as const;

export default function Footer() {
  return (
    <footer className="relative z-10 bg-ground">
      <div className="mx-auto max-w-[1200px] px-5 pb-7 pt-16 sm:px-8">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="min-w-0 max-w-[360px] flex-[1_1_280px]">
            <div className="flex items-center gap-2.5 text-[22px] font-semibold tracking-[-0.01em] text-label">
              <Lumen size={28} glow={false} />
              Forge
            </div>
            <p className="mt-3.5 text-[15px] leading-[23px] text-tertiary">A Bible for iPhone and iPad, with Lumen to read it with you.</p>
          </div>
          <div className="flex flex-wrap gap-x-[72px] gap-y-8">
            {COLUMNS.map(([title, links]) => (
              <div key={title}>
                <div className="pb-1.5 text-[13px] leading-[18px] text-tertiary">{title}</div>
                {links.map(([href, label]) => (
                  <Link key={href} href={href} className="flex min-h-10 items-center text-[15px] text-body transition-colors hover:text-label">
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-hairline pt-5 text-sm text-tertiary">© {new Date().getFullYear()} Forge</div>
      </div>
    </footer>
  );
}
