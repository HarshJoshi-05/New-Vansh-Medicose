"use client";

import React, { useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import {
  REVIEWS_ROW_1,
  REVIEWS_ROW_2,
  ReviewItem,
  STORE_INFO,
} from "@/data/outletData";

function GoogleGIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <div className="mx-2 flex w-[285px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:mx-2.5 sm:w-[370px] sm:p-5">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`h-3.5 w-3.5 ${
                  idx < review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-slate-200 text-slate-200"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <GoogleGIcon />
            <span>{review.timeAgo}</span>
          </div>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-3.5">
        <div>
          <p className="text-xs font-bold text-slate-900">{review.name}</p>
          <p className="text-[11px] text-slate-500">{review.locality}</p>
        </div>
        <span className="text-[11px] font-medium text-slate-500">
          {review.outletTag}
        </span>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="reviews" className="scroll-mt-20 border-t border-slate-200 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <GoogleGIcon />
            <span>
              Google Reviews · {STORE_INFO.rating} · Sample showcase
            </span>
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
            New Vansh Medicose - Sector 62 Google reviews
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            Dual moving-train showcase of sample customer reviews from Shiv
            Park, B-Block Market, and Fortis Hospital vicinity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:self-auto"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Resume track</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause track</span>
            </>
          )}
        </button>
      </div>

      {/* Dual Moving-Train Marquee */}
      <div
        className={`marquee-hover-pause relative mt-7 space-y-5 overflow-hidden ${
          paused ? "marquee-paused" : ""
        }`}
      >
        {/* Subtle edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f4f7f5] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#f4f7f5] to-transparent" />

        {/* Track 1: Leftward */}
        <div className="animate-marquee-left">
          {[...REVIEWS_ROW_1, ...REVIEWS_ROW_1].map((rev, i) => (
            <ReviewCard key={`r1-${rev.id}-${i}`} review={rev} />
          ))}
        </div>

        {/* Track 2: Rightward */}
        <div className="animate-marquee-right">
          {[...REVIEWS_ROW_2, ...REVIEWS_ROW_2].map((rev, i) => (
            <ReviewCard key={`r2-${rev.id}-${i}`} review={rev} />
          ))}
        </div>
      </div>
    </section>
  );
}
