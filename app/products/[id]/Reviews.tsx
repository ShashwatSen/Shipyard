"use client";

import { useState } from "react";

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

const SAMPLE_REVIEWS: Review[] = [
  {
    id: 1,
    author: "Alex R.",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Exceeded expectations right out of the box. Build quality feels solid and it holds up well to daily use.",
  },
  {
    id: 2,
    author: "Priya M.",
    rating: 4,
    date: "1 month ago",
    comment:
      "Great value for the price. Lightweight, reliable, and performs exactly as advertised.",
  },
  {
    id: 3,
    author: "Jordan K.",
    rating: 5,
    date: "2 months ago",
    comment:
      "Bought this before a weekend trip and it didn't disappoint. Would definitely recommend to anyone on the fence.",
  },
];

export default function Reviews({ productId }: { productId: string }) {
  const [filter, setFilter] = useState<number | null>(null);

  const visibleReviews = filter
    ? SAMPLE_REVIEWS.filter((r) => r.rating === filter)
    : SAMPLE_REVIEWS;

  return (
    <section className="mt-10 border-t pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-xl font-bold">Customer Reviews</h2>
        <div className="flex gap-2 text-sm">
          <button
            type="button"
            onClick={() => setFilter(null)}
            className={`px-2 py-1 rounded border ${
              filter === null ? "font-semibold bg-gray-100" : ""
            }`}
          >
            All ({SAMPLE_REVIEWS.length})
          </button>
          {[5, 4].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setFilter(star)}
              className={`px-2 py-1 rounded border ${
                filter === star ? "font-semibold bg-gray-100" : ""
              }`}
            >
              {star}★
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visibleReviews.map((review) => (
          <div key={`${productId}-${review.id}`} className="border rounded p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold">{review.author}</span>
              <span className="text-xs text-gray-500">{review.date}</span>
            </div>
            <div className="text-sm mb-2">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </div>
            <p className="text-sm text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
