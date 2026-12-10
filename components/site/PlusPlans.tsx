"use client";

import { useState } from "react";
import { Icon } from "@/components/site/Icon";
import { APP_STORE_URL } from "@/lib/site";

const H2 = "text-[clamp(32px,3.6vw,48px)] font-medium leading-[1.08] tracking-[-0.03em] text-label";
const H3 = "text-2xl font-semibold leading-[30px] tracking-[-0.015em] text-label";
const PRICE = "text-[44px] font-medium leading-[50px] tracking-[-0.03em] text-label";

function Item({ children }: { children: string }) {
  return (
    <div className="flex items-start gap-2.5 text-base leading-6 text-body">
      <span className="flex pt-[3px]"><Icon name="check" size={17} color="#C4BBB0" /></span>
      <span className="min-w-0 flex-1">{children}</span>
    </div>
  );
}

export function PlusPlans() {
  const [yearly, setYearly] = useState(true);
  const toggle = (on: boolean) =>
    `h-11 rounded-full px-5 text-[15px] font-medium transition-colors ${on ? "bg-label text-ink" : "bg-transparent text-secondary"}`;

  return (
    <>
      <div className="rv flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <div className="font-mono text-xs leading-4 tracking-[0.06em] text-secondary">FORGE PLUS</div>
          <h2 className={`${H2} mt-[18px]`}>Free to read. Plus for more of Lumen.</h2>
        </div>
        <div role="group" aria-label="Billing" className="flex gap-1 rounded-[26px] border border-hairline bg-surface p-1">
          <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)} className={toggle(yearly)}>Yearly</button>
          <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)} className={toggle(!yearly)}>Monthly</button>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap gap-5">
        <div className="rv flex min-w-0 flex-[1_1_380px] flex-col rounded-[28px] border border-hairline bg-surface p-6 sm:p-8">
          <h3 className={H3}>Free</h3>
          <div className="mt-5 min-h-[78px]">
            <div className={PRICE}>$0</div>
            <div className="text-base leading-6 text-secondary">Free to download</div>
          </div>
          <div className="mt-6 flex flex-1 flex-col gap-3 border-t border-hairline pt-6">
            <Item>The Bible reader, with themes, highlights and notes</Item>
            <Item>Reading plans and goals</Item>
            <Item>Lumen answers each week, up to a limit</Item>
          </div>
          <div className="pt-6">
            <a href={APP_STORE_URL} className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-label">
              Get Forge for iPhone<Icon name="chev" size={15} color="#F6F1EA" />
            </a>
          </div>
        </div>
        <div className="rv flex min-w-0 flex-[1_1_380px] flex-col rounded-[28px] border border-[#4A443D] bg-raised p-6 sm:p-8">
          <h3 className={H3}>Forge Plus</h3>
          <div key={yearly ? "yr" : "mo"} className="an mt-5 min-h-[78px]">
            <div className={PRICE}>
              {yearly ? "$69.99" : "$9.99"} <span className="text-lg tracking-normal text-secondary">{yearly ? "a year" : "a month"}</span>
            </div>
            <div className="text-base leading-6 text-secondary">{yearly ? "That is $5.83 a month. Two weeks free to start." : "Two weeks free to start."}</div>
          </div>
          <div className="mt-6 flex flex-1 flex-col gap-3 border-t border-[#4A443D] pt-6">
            <Item>Everything in Free</Item>
            <Item>Lumen without the weekly limit</Item>
            <Item>What Lumen finds for you each morning</Item>
          </div>
          <div className="pt-6">
            <a href={APP_STORE_URL} className="inline-flex h-[52px] items-center rounded-full bg-label px-7 text-[17px] font-semibold text-ink">Start two weeks free</a>
          </div>
        </div>
      </div>
    </>
  );
}
