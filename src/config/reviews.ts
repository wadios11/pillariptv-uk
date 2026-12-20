export interface VerifiedReview {
  id: string;
  author: string;
  location: string;
  device: string;
  dateUk: string;
  quote: string;
  verified: boolean;
}

/**
 * Genuine Customer Testimonials Configuration.
 * IMPORTANT: Do not add fabricated reviews. Populate this array only with
 * genuine, verified UK customer feedback once collected. When empty, the UI
 * automatically displays our transparent UK Service & Verification Commitments
 * rather than invented quotes.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [];

export const UK_TRUST_PILLARS = [
  {
    title: "Trial-First Transparency",
    description:
      "Evaluate stream quality, EPG timing and app compatibility on your own UK broadband during a 24-hour free trial before committing.",
  },
  {
    title: "GBP (£) Straightforward Billing",
    description:
      "Clear British pound pricing with no surprise foreign-currency conversion fees and no 18- or 24-month pay-TV tie-ins.",
  },
  {
    title: "Dedicated UK Setup Help",
    description:
      "Plain-English setup walkthroughs for Fire TV Stick, Samsung & LG Smart TVs, Apple TV, Android TV, Formuler and Windows/macOS.",
  },
  {
    title: "Verified Customer Reviews Only",
    description:
      "We do not publish fabricated screenshots or invented testimonials. Verified UK subscriber feedback is published only with customer consent.",
  },
];
