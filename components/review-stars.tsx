import { Star } from "lucide-react";

type ReviewStarsProps = {
  rating: number;
};

export function ReviewStars({ rating }: ReviewStarsProps) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: rating }).map((_, index) => (
        <Star
          key={index}
          className="h-4 w-4 fill-accent text-accent"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
