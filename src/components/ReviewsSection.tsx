import React from "react";

const REVIEW_IMAGES = [
  { src: "/images/reviews/review-1.webp", alt: "UK IPTV customer review on WhatsApp 1" },
  { src: "/images/reviews/review-2.webp", alt: "Firestick UK IPTV easy setup review 2" },
  { src: "/images/reviews/review-3.webp", alt: "UK IPTV smooth streaming customer review 3" },
  { src: "/images/reviews/review-4.webp", alt: "UK IPTV fast support customer review 4" },
  { src: "/images/reviews/review-5.webp", alt: "UK IPTV multi-device customer review 5" },
  { src: "/images/reviews/review-6.webp", alt: "Pillar IPTV UK customer satisfaction review 6" },
  { src: "/images/reviews/review-7.webp", alt: "UK IPTV 4K streaming customer review 7" },
];

export function ReviewsSection() {
  const repeated = [...REVIEW_IMAGES, ...REVIEW_IMAGES];

  return (
    <section className="py-16 sm:py-20 overflow-hidden" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="reviews-heading"
            className="font-display text-3xl font-semibold text-white sm:text-[42px]"
          >
            Top Rated IPTV <span className="text-[#25c96f]">UK 2026 Reviews</span>
          </h2>

          <div className="mt-5 flex justify-center">
            <img
              src="/images/reviews/trustpilot-badge.webp"
              alt="Rated Excellent 5 stars on Trustpilot"
              width={320}
              height={53}
              loading="lazy"
              decoding="async"
              className="h-auto w-[280px] sm:w-[340px] object-contain"
            />
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0c0c0c] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0c0c0c] to-transparent sm:w-20" />

          <div className="animate-marquee items-stretch gap-5">
            {repeated.map((rev, idx) => (
              <div
                key={`${rev.src}-${idx}`}
                className="aspect-[9/16] w-[245px] shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-[#0b141a] shadow-2xl sm:w-[265px]"
              >
                <img
                  src={rev.src}
                  alt={rev.alt}
                  width={265}
                  height={495}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
