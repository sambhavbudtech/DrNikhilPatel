"use client";

import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import useCarouselControls from "@/components/useCarouselControls";

const reviews = [
  {
    name: "Hardik Toliya",
    feedback: "Dr. Nikhil Patel is an excellent physician with outstanding diagnostic skills.",
    avatarClass: "bg-emerald-100 text-emerald-800",
    rating: 5,
  },
  {
    name: "Govindbhai Prajapati Ambalal",
    feedback:
      "Superb facility in advanced hospital and dr nikhil is very good dr and he is gently consult the patient",
    avatarClass: "bg-violet-100 text-violet-800",
    rating: 5,
  },
  {
    name: "Dipu Bhalla",
    feedback:
      "Nice doctor good behaviour and nice explain my condition",
    avatarClass: "bg-amber-100 text-amber-800",
    rating: 5,
  },
  {
    name: "Rakesh Dave",
    feedback:
      "I went to Advanced Super Speciality Hospital for chikungunya treatment, and overall, I had a good experience. Dr.nikhil .B.Patel is knowledgeable, and the staff was helpful.",
    avatarClass: "bg-rose-100 text-rose-800",
    rating: 5,
  },
  {
    name: "Ankur Parikh",
    feedback:
      "Dr Nikhil Patel is qualified Critical Care Specialist. His knowledge in this field is vast and has managed many complicated cases with positive outcomes. He highly believes and follows ethical practice.",
    avatarClass: "bg-sky-100 text-sky-800",
    rating: 5,
  },
  {
    name: "Jitendra M Raval",
    feedback: "Good hospital and good behaviour of doctor",
    avatarClass: "bg-indigo-100 text-indigo-800",
    rating: 5,
  },
  {
    name: "Freny Patel",
    feedback:
      "First National Board Certified Critical Care Super Specialist in Gandhinagar. I must recommend Dr. Nikhil's opinion. Very calm and polite with patients.",
    avatarClass: "bg-teal-100 text-teal-800",
    rating: 5,
  },
  {
    name: "Shital Shukla",
    feedback:
      "Best doctor, polite nature. Having good knowledge regarding diagnosis.",
    avatarClass: "bg-orange-100 text-orange-800",
    rating: 5,
  },
  {
    name: "Vinubhai Patel",
    feedback:
      "Bau saro swabhav chhe saheb no bau sari rite samjavyu aabhar saheb",
    avatarClass: "bg-fuchsia-100 text-fuchsia-800",
    rating: 5,
  },
];

function getInitials(name) {
  const nameParts = name.trim().split(/\s+/);
  return `${nameParts[0][0]}${nameParts.length > 1 ? nameParts[nameParts.length - 1][0] : ""}`.toUpperCase();
}

function RatingStars({ rating }) {
  return (
    <span
      aria-label={`${rating} out of 5 stars`}
      className="mt-1 flex items-center gap-0.5 text-amber-400"
      role="img"
    >
      {Array.from({ length: rating }, (_, index) => (
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="currentColor"
          key={index}
          viewBox="0 0 20 20"
        >
          <path d="m10 1.5 2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.52l-5.1 2.68.97-5.68L1.75 7.5l5.7-.83L10 1.5Z" />
        </svg>
      ))}
    </span>
  );
}

function CarouselArrow({ direction }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-5 w-5 ${direction === "left" ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function VoicesOfTrust() {
  const { canScrollNext, canScrollPrevious, scroll, trackRef } =
    useCarouselControls();

  return (
    <section
      aria-labelledby="voices-of-trust-title"
      className="scroll-mt-20 bg-slate-50 py-12 sm:py-16 lg:py-20"
      id="voices-of-trust"
    >
      <div className="site-container">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
            Google reviews
          </p>
          <h2
            className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            id="voices-of-trust-title"
          >
            Voices of Trust
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            A selection of feedback shared by patients and their families.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative">
            <button
              aria-controls="patient-reviews-carousel"
              aria-label="Show previous reviews"
              className="absolute top-[calc(50%-10px)] left-0 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand/30 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-35"
              disabled={!canScrollPrevious}
              onClick={() => scroll(-1)}
              type="button"
            >
              <CarouselArrow direction="left" />
            </button>
            <div
              aria-label="Patient reviews"
              aria-roledescription="carousel"
              className="hide-scrollbar mx-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 sm:gap-6"
              id="patient-reviews-carousel"
              ref={trackRef}
              role="region"
              tabIndex={0}
            >
              {reviews.map((review) => (
                <article
                  aria-label={`Review by ${review.name}`}
                  className="flex h-auto w-full shrink-0 snap-start flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm shadow-slate-900/[0.03] sm:w-[calc(50%-0.75rem)] sm:p-6 lg:w-[calc(33.333%-1rem)]"
                  data-carousel-item
                  key={review.name}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-semibold ${review.avatarClass}`}
                    >
                      {getInitials(review.name)}
                    </span>
                    <p className="min-w-0 truncate font-semibold text-slate-900">
                      {review.name}
                    </p>
                  </div>
                  <RatingStars rating={review.rating} />
                  <p className="review-scrollbar mt-3 min-h-0 flex-1 overflow-y-auto pr-2 text-sm leading-6 text-slate-700">
                    “{review.feedback}”
                  </p>
                </article>
              ))}
            </div>
            <button
              aria-controls="patient-reviews-carousel"
              aria-label="Show more reviews"
              className="absolute top-[calc(50%-10px)] right-0 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand/30 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-35"
              disabled={!canScrollNext}
              onClick={() => scroll(1)}
              type="button"
            >
              <CarouselArrow direction="right" />
            </button>
          </div>

          <div className="mt-5 flex justify-center">
            <Button
              href="https://share.google/oMrT5IdoWNb4BHgT0"
              rel="noopener noreferrer"
              target="_blank"
              variant="secondary"
              className="capitalize"
            >
              See all reviews
              <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
