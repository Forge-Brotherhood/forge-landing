import Link from "next/link";
import { Lumen } from "@/components/site/Lumen";
import { APP_STORE_URL } from "@/lib/site";

const LINKS = [
  ["/#reader", "The Bible"],
  ["/#finds", "Lumen"],
  ["/#cards", "Study"],
  ["/#day", "Your week"],
  ["/#plus", "Forge Plus"],
  ["/#privacy", "Privacy"],
] as const;

// On a phone the pill stays pinned to the top while you scroll. With `overlay` it takes no
// space, so it sits over the home page's gold header.
export function Header({ overlay = false }: { overlay?: boolean }) {
  return (
    <div className={`relative z-50 flex items-start justify-center px-3 max-sm:sticky max-sm:top-0 sm:px-4 ${overlay ? "h-0" : "pb-6"}`}>
      <nav
        aria-label="Site"
        className="mt-3 flex w-full items-center justify-between gap-1 rounded-[32px] border border-hairline bg-ink py-2 pl-4 pr-2 shadow-[0_12px_30px_-12px_rgba(23,19,15,0.5)] sm:mt-5 sm:w-auto sm:flex-wrap sm:justify-center sm:border-ink sm:pl-5"
      >
        <Link href="/" className="flex min-h-11 items-center gap-2.5 pr-4 text-lg font-semibold tracking-[-0.01em] text-label">
          <Lumen size={24} glow={false} />
          Forge
        </Link>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="hidden min-h-11 items-center px-3 text-[15px] text-secondary transition-colors hover:text-label sm:inline-flex">
            {label}
          </a>
        ))}
        <a href={APP_STORE_URL} className="inline-flex h-11 items-center rounded-full bg-label px-5 text-[15px] font-semibold text-ink sm:ml-2">
          Get the app
        </a>
      </nav>
    </div>
  );
}
