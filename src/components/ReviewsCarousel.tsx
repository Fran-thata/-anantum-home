import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { PatientReview } from '../data/clinicData';

const LONG_REVIEW = 230;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

function ReviewCard({ review }: { review: PatientReview }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.quote.length > LONG_REVIEW;

  return (
    <article className="h-full bg-white rounded-2xl p-7 border border-[#EEE5D7] shadow-sm flex flex-col">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="w-11 h-11 rounded-full bg-[#F5E3D0] text-[#8C7444] flex items-center justify-center font-semibold text-sm shrink-0"
        >
          {initials(review.author)}
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#2D2D2D] truncate">{review.author}</p>
          <p className="text-xs text-[#8D8D8D]">{review.date} · Google</p>
        </div>
      </div>

      <div
        className="flex items-center gap-0.5 text-[#C9AB72] mt-4"
        aria-label={`${review.rating} de 5 estrellas en Google`}
      >
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-current" />
        ))}
      </div>

      <p
        className={`text-[14.5px] text-[#3A3A36] leading-relaxed mt-3 whitespace-pre-line ${
          isLong && !expanded ? 'line-clamp-6' : ''
        }`}
      >
        {review.quote}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 self-start text-sm font-medium text-[#8C7444] hover:text-[#2D2D2D] transition-colors cursor-pointer"
        >
          {expanded ? 'Leer menos' : 'Leer más'}
        </button>
      )}
    </article>
  );
}

export function ReviewsCarousel({ reviews }: { reviews: PatientReview[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const goTo = useCallback((p: number) => {
    const el = trackRef.current;
    if (!el) return;
    const max = Math.max(0, Math.round(el.scrollWidth / el.clientWidth) - 1);
    const target = p < 0 ? max : p > max ? 0 : p;
    el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (paused || pages <= 1) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => goTo(page + 1), 6500);
    return () => window.clearInterval(id);
  }, [paused, page, pages, goTo]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carrusel"
      aria-label="Reseñas de pacientes en Google"
    >
      <div
        ref={trackRef}
        onScroll={measure}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            className="snap-start shrink-0 w-[88%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]"
          >
            <ReviewCard review={review} />
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-7">
          <button
            type="button"
            onClick={() => goTo(page - 1)}
            aria-label="Reseñas anteriores"
            className="w-10 h-10 rounded-full border border-[#D4C4B0] bg-white text-[#2D2D2D] hover:border-[#C9AB72] hover:text-[#8C7444] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a la página ${i + 1} de reseñas`}
                aria-current={i === page}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === page ? 'w-6 bg-[#C9AB72]' : 'w-2 bg-[#D4C4B0] hover:bg-[#C9AB72]/60'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(page + 1)}
            aria-label="Reseñas siguientes"
            className="w-10 h-10 rounded-full border border-[#D4C4B0] bg-white text-[#2D2D2D] hover:border-[#C9AB72] hover:text-[#8C7444] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
