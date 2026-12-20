import React from "react";
import Link from "next/link";
import { CheckCircle2, Tv, Wifi, Clock, ShieldCheck } from "lucide-react";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrialRequestForm } from "@/components/TrialRequestForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildMetadata({
  title: "IPTV Free Trial UK — 24-Hour Evaluation Access (No Card Required)",
  description:
    "Request a 24-hour UK IPTV free trial with no payment card required. Test HD & 4K picture quality, UK EPG timing and stability on Firestick, Smart TV and Apple TV.",
  path: "/free-trial",
  keywords: [
    "IPTV free trial UK",
    "24 hour IPTV trial UK",
    "test IPTV Firestick UK",
    "free IPTV trial United Kingdom",
  ],
});

const TRIAL_FAQS = [
  {
    question: "Do I need to enter a debit or credit card for the UK free trial?",
    answer:
      "No. You do not need to provide any payment details to request a 24-hour evaluation trial. It ends automatically after 24 hours with zero obligation.",
  },
  {
    question: "What should I test during my 24-hour UK trial?",
    answer:
      "Test channel loading speed on your own UK broadband during peak evening hours (19:00–22:00 GMT/BST), check that EPG programme times align to UK time, test HD/4K playback on your living-room TV, and confirm your preferred regional and sports categories.",
  },
  {
    question: "Which devices can I use for the free trial?",
    answer:
      "You can test on Amazon Fire TV Stick, Samsung Smart TV, LG Smart TV, Android TV, Google TV, Apple TV, iOS, Formuler boxes or Windows/macOS. See our Installation Guides if you need help setting up a player app first.",
  },
  {
    question: "How quickly will I receive my trial setup details?",
    answer:
      "Once you submit the request form, you can also fast-track activation through our UK WhatsApp support desk during operating hours for rapid onboarding.",
  },
];

export default function FreeTrialPage() {
  const faqJsonLd = buildFaqJsonLd(TRIAL_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="page-header-ambient border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "24-Hour Free Trial", path: "/free-trial" },
            ]}
          />
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#25c96f]/35 bg-[#25c96f]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#25c96f]">
              United Kingdom · Zero Obligation
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">
              Get Your 24-Hour{" "}
              <span className="text-[#25c96f]">UK IPTV Free Trial</span> Today
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#c6cbd2]">
              Always test before you subscribe. Evaluate HD &amp; 4K picture quality, UK
              EPG timing and evening streaming stability on your own broadband connection
              and streaming device before choosing a GBP (£) plan.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-display text-3xl font-semibold text-white">
            Claim Your <span className="text-[#25c96f]">24-Hour UK Trial</span>
          </h2>
          <TrialRequestForm />
        </div>
      </section>

      {/* Why Test First */}
      <section className="border-t border-white/10 py-14">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-white sm:text-4xl">
            4 Essential Things to Test on{" "}
            <span className="text-[#25c96f]">UK Broadband</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Wifi,
                title: "Peak-Evening Stability",
                desc: "Test between 19:00 and 22:00 GMT/BST on BT, Sky, Virgin Media or TalkTalk to verify smooth playback.",
              },
              {
                icon: Clock,
                title: "UK Time-Zone EPG",
                desc: "Confirm TV Guide schedules match Europe/London time cleanly across England, Scotland, Wales & NI categories.",
              },
              {
                icon: Tv,
                title: "Device & Remote Flow",
                desc: "Verify smooth channel zapping on Fire TV Stick, Samsung Tizen, LG webOS or Apple TV before subscribing.",
              },
              {
                icon: ShieldCheck,
                title: "Support Responsiveness",
                desc: "Ask our UK support desk any setup or app question during the trial so you know help is genuinely available.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="dark-card p-6">
                  <Icon className="h-6 w-6 text-[#25c96f]" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-[#c6cbd2]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#25c96f]" /> Need setup help first?
            </span>
            <Link href="/installation" className="font-semibold text-[#25c96f] hover:underline">
              Open UK Device Installation Guides →
            </Link>
            <Link
              href="/blog/iptv-free-trial-guide-uk"
              className="font-semibold text-[#25c96f] hover:underline"
            >
              Read our 10-Point Free Trial Checklist →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-white sm:text-4xl">
            Free Trial <span className="text-[#25c96f]">FAQ</span>
          </h2>
          <FaqAccordion items={TRIAL_FAQS} />
        </div>
      </section>
    </>
  );
}
