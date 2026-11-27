import { FormEvent, useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { PRODUCTS, Review } from '../data/catalog';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'initials'>) => void;
}

const FIT_OPTIONS: Review['fit'][] = ['Runs Slim', 'True to Size', 'Relaxed'];

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [name, setName] = useState('');
  const [garment, setGarment] = useState(PRODUCTS[0].name);
  const [rating, setRating] = useState(5);
  const [fit, setFit] = useState<Review['fit']>('True to Size');
  const [comment, setComment] = useState('');

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    onAddReview({
      name: name.trim(),
      garment,
      rating,
      fit,
      comment: comment.trim(),
    });
    setName('');
    setComment('');
    setRating(5);
    setFit('True to Size');
  };

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-stone/60 border-t border-obsidian/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs text-cobalt font-bold tracking-wide">
              04. Client Telemetry &amp; Reviews
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-2 text-obsidian">
              Worn &amp; Verified
            </h2>
          </div>

          <div className="inline-flex items-center gap-5 bg-alabaster px-6 py-4 rounded-xl border border-obsidian/10">
            <div>
              <div className="font-display font-extrabold tabular-nums text-3xl leading-none text-obsidian">
                {avgRating}
              </div>
              <div className="flex items-center gap-0.5 text-amber-600 mt-1.5" aria-label={`Average rating ${avgRating} out of 5`}>
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
            <div className="h-9 w-px bg-obsidian/10" />
            <div className="text-xs font-mono text-obsidian/70 space-y-0.5">
              <p className="font-bold text-obsidian tabular-nums">
                {reviews.length} Verified Reviews
              </p>
              <p>98% Recommend True-to-Size Fit</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-alabaster p-6 rounded-xl border border-obsidian/10 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-obsidian text-alabaster font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {review.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display font-bold text-base text-obsidian">
                          {review.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-800 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verified Buyer
                        </span>
                      </div>
                      <p className="font-mono text-xs text-obsidian/55">
                        {review.garment} · {review.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {[0, 1, 2, 3, 4].map((starIndex) => (
                      <Star
                        key={starIndex}
                        className={`w-3.5 h-3.5 ${
                          starIndex < review.rating
                            ? 'text-amber-600 fill-current'
                            : 'text-obsidian/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-obsidian/80 leading-relaxed">“{review.comment}”</p>

                <p className="font-mono text-xs text-obsidian/65">
                  Fit Telemetry: <span className="font-bold text-obsidian">{review.fit}</span>
                </p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-alabaster p-6 sm:p-7 rounded-xl border border-obsidian/10 lg:sticky lg:top-24">
              <h3 className="font-display font-bold text-xl text-obsidian">
                Share Your Wear Report
              </h3>
              <p className="text-xs text-obsidian/65 mt-1 mb-5">
                Submit your fit, comfort, and smart-textile feedback to our community.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block font-mono text-xs text-obsidian/70 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-stone/50 border border-obsidian/15 text-sm text-obsidian focus:outline-none focus:border-cobalt"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="review-garment"
                      className="block font-mono text-xs text-obsidian/70 mb-1.5"
                    >
                      Garment Purchased
                    </label>
                    <select
                      id="review-garment"
                      value={garment}
                      onChange={(e) => setGarment(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-stone/50 border border-obsidian/15 text-sm text-obsidian focus:outline-none focus:border-cobalt"
                    >
                      {PRODUCTS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="review-rating"
                      className="block font-mono text-xs text-obsidian/70 mb-1.5"
                    >
                      Rating
                    </label>
                    <select
                      id="review-rating"
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-stone/50 border border-obsidian/15 text-sm text-obsidian focus:outline-none focus:border-cobalt"
                    >
                      <option value={5}>5.0 — Exceptional</option>
                      <option value={4}>4.0 — Great</option>
                      <option value={3}>3.0 — Good</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-xs text-obsidian/70 mb-1.5">
                    Fit Feedback
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {FIT_OPTIONS.map((option) => {
                      const selected = fit === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFit(option)}
                          className={`py-2 px-2 rounded-lg border text-xs font-mono transition-colors ${
                            selected
                              ? 'bg-obsidian text-alabaster border-obsidian'
                              : 'border-obsidian/15 text-obsidian/75 hover:border-obsidian/40'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block font-mono text-xs text-obsidian/70 mb-1.5"
                  >
                    Review Notes
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="How did the fabric perform in wind, rain, or daily commute?"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-stone/50 border border-obsidian/15 text-sm text-obsidian focus:outline-none focus:border-cobalt"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-obsidian text-alabaster font-semibold text-sm hover:bg-cobalt transition-colors focus-visible:outline-2 focus-visible:outline-cobalt"
                >
                  Publish Verified Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
