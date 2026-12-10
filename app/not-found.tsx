import Link from "next/link";
import { Header } from "@/components/Header";
import { Lumen } from "@/components/site/Lumen";

export default function NotFound() {
  return (
    <div className="overflow-x-clip bg-ground text-body">
      <Header />
      <div className="flex flex-col items-center px-5 pb-32 pt-20 text-center sm:pt-28">
        <Lumen size={88} label="Lumen" />
        <div className="mt-8 font-mono text-xs leading-4 tracking-[0.06em] text-secondary">404</div>
        <h1 className="mt-4 text-[clamp(36px,5vw,60px)] font-medium leading-[1.05] tracking-[-0.035em] text-label">Page Not Found</h1>
        <p className="mt-4 max-w-md text-lg leading-7 text-secondary">This page doesn&apos;t exist.</p>
        <Link href="/" className="mt-9 inline-flex h-14 items-center rounded-full bg-label px-7 text-[17px] font-semibold text-ink">Back Home</Link>
      </div>
    </div>
  );
}
