"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import useCarouselControls from "@/components/useCarouselControls";
import blogArticles from "@/data/blogData";

function ArrowIcon({ direction }) {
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

export default function BlogSection() {
  const { canScrollNext, canScrollPrevious, scroll, trackRef } =
    useCarouselControls();

  return (
    <section
      aria-labelledby="blog-title"
      className="scroll-mt-20 overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
      id="blog"
    >
      <div className="site-container">
        <Reveal className="mb-9 flex flex-col gap-6 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
              Health insights
            </p>
            <h2
              className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              id="blog-title"
            >
              Helpful reads for better health
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Explore practical guides to critical care, recovery, and
              everyday health.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              aria-controls="health-articles"
              aria-label="Show previous articles"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-35"
              disabled={!canScrollPrevious}
              onClick={() => scroll(-1)}
              type="button"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              aria-controls="health-articles"
              aria-label="Show more articles"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-35"
              disabled={!canScrollNext}
              onClick={() => scroll(1)}
              type="button"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div
            aria-label="Health articles"
            aria-roledescription="carousel"
            className="hide-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:gap-6 sm:px-8 lg:mx-0 lg:px-0"
            id="health-articles"
            ref={trackRef}
            role="region"
            tabIndex={0}
          >
            {blogArticles.map((article) => (
              <article
                className="group flex w-[min(84vw,22rem)] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                data-carousel-item
                key={article.slug}
              >
                <Link
                  aria-label={`Read ${article.title}`}
                  className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand"
                  href={`/blog/${article.slug}`}
                >
                  <div
                    aria-label={article.imageAlt}
                    className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-emerald-100 via-slate-100 to-sky-100"
                    role="img"
                    style={{
                      backgroundImage: `linear-gradient(135deg, rgb(16 185 129 / 12%), rgb(14 165 233 / 12%)), url("${article.image}")`,
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                    }}
                  >
                    <span className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                      {article.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-medium text-slate-500">
                      {article.readingTime}
                    </p>
                    <h3 className="mt-3 font-serif text-xl leading-snug font-bold text-slate-900 transition-colors group-hover:text-brand sm:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                      {article.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
                      Read article
                      <ArrowIcon direction="right" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
