import { reviews } from "@/data/reviews";
import { LuxurySection } from "@/components/luxury-section";
import { ReviewStars } from "@/components/review-stars";

export function Testimonials() {
  return (
    <LuxurySection
      eyebrow="Guest Impressions"
      title="A dining room remembered for poise, warmth, and precision."
      description="A few words from guests who chose Oasis Twist Dine for celebrations, business dinners, and evenings worth savoring."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.name}
            className="rounded-[2rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(11,18,20,0.72))] p-7"
          >
            <ReviewStars rating={review.rating} />
            <p className="mt-6 font-serif text-3xl leading-tight text-foreground">
              &ldquo;{review.quote}&rdquo;
            </p>
            <div className="mt-6 text-sm text-muted">
              <p className="text-foreground">{review.name}</p>
              <p>{review.title}</p>
            </div>
          </article>
        ))}
      </div>
    </LuxurySection>
  );
}
