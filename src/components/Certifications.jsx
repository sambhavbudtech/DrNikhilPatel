"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import useCarouselControls from "@/components/useCarouselControls";
import websiteData from "@/data/websiteData";

const certificates = websiteData.certificates;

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

export default function Certifications() {
  const {
    canScrollNext,
    canScrollPrevious,
    scroll,
    trackRef,
  } = useCarouselControls();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selectedCertificate =
    selectedIndex === null ? null : certificates[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) => (current + 1) % certificates.length);
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex(
          (current) => (current - 1 + certificates.length) % certificates.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  function showPreviousCertificate() {
    setSelectedIndex(
      (current) => (current - 1 + certificates.length) % certificates.length,
    );
  }

  function showNextCertificate() {
    setSelectedIndex((current) => (current + 1) % certificates.length);
  }

  return (
    <section
      aria-labelledby="certifications-title"
      className="scroll-mt-20 bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-12 sm:py-16 lg:py-20"
      id="certifications"
    >
      <div className="site-container">
        <Reveal className="mb-9 text-center sm:mb-11">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
            Gallery
          </p>
          <h2
            className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            id="certifications-title"
          >
            Certifications
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Explore Dr. Nikhil Patel&apos;s certificates and professional
            credentials.
          </p>
        </Reveal>

        <div className="relative">
          <button
            aria-controls="certification-carousel"
            aria-label="Show previous certificates"
            className="absolute top-1/2 left-0 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-brand/30 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-35"
            disabled={!canScrollPrevious}
            onClick={() => scroll(-1)}
            type="button"
          >
            <CarouselArrow direction="left" />
          </button>
          <button
            aria-controls="certification-carousel"
            aria-label="Show more certificates"
            className="absolute top-1/2 right-0 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-brand/30 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-35"
            disabled={!canScrollNext}
            onClick={() => scroll(1)}
            type="button"
          >
            <CarouselArrow direction="right" />
          </button>

          <div
            aria-label="Certificate preview gallery"
            aria-roledescription="carousel"
            className="hide-scrollbar mx-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 sm:gap-6"
            id="certification-carousel"
            ref={trackRef}
            role="region"
            tabIndex={0}
          >
            {certificates.map((certificate, index) => (
              <article
                className="w-full shrink-0 snap-start sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                data-carousel-item
                key={certificate.id}
              >
                <button
                  aria-label={`View ${certificate.name}`}
                  className="group block w-full overflow-hidden rounded-xl border border-sky-200 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  onClick={() => setSelectedIndex(index)}
                  type="button"
                >
                  <div className="relative aspect-[4/3] w-full bg-white">
                    <Image
                      alt={certificate.name}
                      className="object-contain p-2"
                      fill
                      sizes="(min-width: 64rem) 20vw, (min-width: 40rem) 45vw, 90vw"
                      src={certificate.image}
                    />
                  </div>
                </button>  
              </article>
            ))}
          </div>
        </div>
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            aria-labelledby="certificate-lightbox-title"
            aria-modal="true"
            className="relative w-full max-w-5xl rounded-2xl bg-white p-4 shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3
                  className="font-semibold text-slate-900"
                  id="certificate-lightbox-title"
                >
                  {selectedCertificate.name}
                </h3>
              </div>
              <button
                aria-label="Close certificate preview"
                autoFocus
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={() => setSelectedIndex(null)}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
            </div>
            <div className="relative aspect-[720/470] w-full overflow-hidden rounded-lg border border-slate-100">
              <Image
                alt={selectedCertificate.name}
                className="object-contain p-2"
                fill
                sizes="(min-width: 64rem) 80vw, 95vw"
                src={selectedCertificate.image}
              />
            </div>
            <div className="mt-4 flex justify-between gap-3">
              <Button
                className="px-4 capitalize"
                variant="secondary"
                onClick={showPreviousCertificate}
                type="button"
              >
                <CarouselArrow direction="left" />
                Previous
              </Button>
              <Button
                className="px-4 capitalize"
                variant="secondary"
                onClick={showNextCertificate}
                type="button"
              >
                Next
                <CarouselArrow direction="right" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
