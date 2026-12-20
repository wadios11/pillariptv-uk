import React from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, Quote } from "lucide-react";
import { VERIFIED_REVIEWS, UK_TRUST_PILLARS } from "@/config/reviews";

export function ReviewsSection() {
  const hasGenuineReviews = VERIFIED_REVIEWS.length > 0;

  return (
    <section className="py-16 sm:py-20" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d1d1d1]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#25c96f]" />
            UK Customer Standards
          </span>
          <h2
            id="reviews-heading"
            className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl"
          >
            {hasGenuineReviews
              ? "Verified UK Customer Feedback"
              : "Built on Transparent UK Streaming Standards"}
          </h2>
          <p className="mt-3 text-base text-[#b8bec7]">
            {hasGenuineReviews
              ? "Genuine feedback submitted by verified UK households."
              : "Rather than publishing unverified chat screenshots, we invite every UK household to test the service first-hand with a 24-hour free trial."}
          </p>
        </div>

        {hasGenuineReviews ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VERIFIED_REVIEWS.map((review) => (
              <article key={review.id} className="dark-card flex flex-col justify-between p-6">
                <div>
                  <Quote className="h-6 w-6 text-[#25c96f]/70" />
                  <p className="mt-3 text-sm leading-relaxed text-[#d9dde2]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-white/10 pt-4 text-xs text-[#9ca3af]">
                  <p className="font-semibold text-white">{review.author}</p>
                  <p>
                    {review.location} · {review.device} · {review.dateUk}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UK_TRUST_PILLARS.map((pillar) => (
              <div key={pillar.title} className="dark-card p-6">
                <CheckCircle2 className="h-6 w-6 text-[#25c96f]" />
                <h3 className="mt-4 text-lg font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8bec7]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/free-trial"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#25c96f] hover:underline"
          >
            Test performance on your own UK broadband with a 24-hour trial →
          </Link>
        </div>
      </div>
    </section>
  );
}
