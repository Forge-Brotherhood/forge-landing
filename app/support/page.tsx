/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Icon, type IconName } from "@/components/site/Icon";
import { PageHero } from "@/components/site/Doc";

export const metadata: Metadata = pageMetadata("Support", "Answers to common questions about Forge, Lumen and Forge Plus, and how to reach us.", "/support");

const faqs = [
  {
    question: "What is Forge?",
    answer: "Forge brings Bible reading, notes, highlights, and personal faith goals together with Lumen, an AI guide for exploring Scripture. It is designed for iPhone and iPad."
  },
  {
    question: "How do I sign in?",
    answer: "Use Sign in with Apple, Google, an email verification code, or a passkey you have registered. Email sign-in sends a one-time code; it does not require a password. Check your spam folder and confirm the email address if the code does not arrive."
  },
  {
    question: "What is Forge Plus?",
    answer: "Forge offers free features and optional monthly or annual Forge Plus subscriptions. The app shows current prices, included features, and any trial terms before purchase. Subscriptions renew automatically unless canceled through your Apple Account settings."
  },
  {
    question: "How do I restore or cancel a subscription?",
    answer: "Use Restore Purchases in the app while signed in to the Apple Account used for purchase. To manage or cancel a subscription, open iOS Settings, select your name, then Subscriptions. Deleting Forge or your Forge account does not cancel an Apple subscription."
  },
  {
    question: "How do I delete my account?",
    answer: "Open your profile, choose Account, then Delete account and follow the confirmation steps. Account deletion is permanent. Contact support@forge-app.io if you cannot access your account."
  },
  {
    question: "How does Lumen use my information?",
    answer: "Lumen sends your question and relevant context to Forge and OpenAI to produce a response. Saved private content is encrypted, and background work uses a temporary grant to shared content. You can manage Lumen memories in the app. Read our Privacy Policy for details and provider data practices."
  },
  {
    question: "Do I need to share my location?",
    answer: "No. Location is optional for finding nearby churches. You can search by church name or place without device location access. Change Forge's location permission in iOS Settings."
  },
  {
    question: "Can I rely on every Lumen answer?",
    answer: "Lumen is an AI guide and can make mistakes. Check the Bible passage and relevant sources, and discuss important spiritual questions with your church or pastor."
  }
];

const CONTACTS: { icon: IconName; title: string; text: string; href: string; link: string }[] = [
  { icon: "mail", title: "Email Us", text: "For general inquiries and support", href: "mailto:support@forge-app.io", link: "support@forge-app.io" },
  { icon: "lock", title: "Privacy and Your Data", text: "Read how Forge handles your information", href: "/privacy", link: "Privacy Policy" },
  { icon: "church", title: "Partnership", text: "For churches and organizations", href: "mailto:partners@forge-app.io", link: "partners@forge-app.io" },
];

const WRAP = "mx-auto max-w-[1200px] px-5 sm:px-8";

export default function SupportPage() {
  return (
    <div className="overflow-x-clip bg-ground text-body">
      <Header />
      <PageHero label="SUPPORT" title="How Can We Help?" intro="Get answers to your questions and connect with our team" />

      <section className={`${WRAP} pb-16 sm:pb-24`}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CONTACTS.map((c) => (
            <div key={c.title} className="flex flex-col rounded-[28px] border border-hairline bg-surface p-6 sm:p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-raised"><Icon name={c.icon} size={20} color="#F6F1EA" /></span>
              <h3 className="mt-6 text-xl font-semibold leading-[26px] tracking-[-0.01em] text-label">{c.title}</h3>
              <p className="mt-2 flex-1 text-base leading-6 text-secondary">{c.text}</p>
              <a href={c.href} className="mt-5 inline-flex min-h-11 items-center gap-1.5 self-start text-base font-medium text-cyan transition-colors hover:text-[#8FE7FF]">
                {c.link}<Icon name="chev" size={15} color="currentColor" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className={`${WRAP} pb-16 sm:pb-24`}>
        <div className="mx-auto max-w-[760px]">
          <h2 className="text-[clamp(30px,3.6vw,44px)] font-medium leading-[1.1] tracking-[-0.03em] text-label">Frequently Asked Questions</h2>
          <div className="mt-8 rounded-[28px] border border-hairline bg-surface px-5 sm:px-7">
            {faqs.map((faq, index) => (
              <details key={index} className="group border-b border-hairline last:border-b-0">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold leading-6 text-label [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-raised transition-transform duration-300 group-open:rotate-45">
                    <Icon name="plus" size={16} color="#C4BBB0" />
                  </span>
                </summary>
                <p className="pb-5 pr-12 text-base leading-[26px] text-secondary">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-4 rounded-[28px] border border-hairline bg-surface p-6 sm:p-7">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-raised"><Icon name="clock" size={20} color="#F6F1EA" /></span>
            <div>
              <h3 className="text-lg font-semibold leading-6 text-label">Response Times</h3>
              <p className="mt-2 text-base leading-[26px] text-secondary">
                We read support requests and aim to respond within 24-48 hours. Include your app version, device model, and a description of the issue. Do not send sign-in codes, passwords, or recovery keys.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-hairline px-5 pb-[100px] pt-[88px] text-center sm:px-8 sm:pb-[120px] sm:pt-[104px]">
        <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-1/2 h-[360px] w-[900px] -ml-[450px] rounded-full bg-[radial-gradient(closest-side,rgba(255,154,52,0.16),rgba(255,154,52,0))]" />
        <div className="relative">
          <h2 className="text-[clamp(32px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.035em] text-label">Still Have Questions?</h2>
          <p className="mx-auto mt-4 max-w-[560px] text-lg leading-7 text-secondary">
            We're here to help. Reach out anytime and we'll get back to you as soon as we can.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="mailto:support@forge-app.io" className="inline-flex h-14 items-center rounded-full bg-label px-7 text-[17px] font-semibold text-ink">Contact Support</a>
            <Link href="/privacy" className="inline-flex h-14 items-center rounded-full border border-hairline bg-surface px-7 text-[17px] font-medium text-label transition-colors hover:border-muted">Privacy Policy</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
