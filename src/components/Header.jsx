"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";

const navigation = [
  ["Home", "hero"],
  ["Our Expertise", "areas-of-expertise"],
  ["Why Choose Us", "why-choose-us"],
  ["Hospital", "our-hospital"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
];

function AppointmentLink({ className = "capitalize", onClick }) {
  return (
    <Button
      className={className}
      href="#contact"
      onClick={onClick}
    >
      Book appointment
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
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handlePointerDown(event) {
      if (!mobileMenuRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl"
      id="header"
    >
      <nav
        aria-label="Main navigation"
        className="site-container flex h-[4.5rem] animate-fade-up items-center justify-between gap-4 motion-reduce:animate-none lg:h-20"
      >
        <a
          aria-label="Dr. Nikhil Patel, home"
          className="flex min-w-0 items-center gap-2.5"
          href="#hero"
        >
          <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-brand/20 bg-brand/10 text-xs font-bold tracking-wide text-brand-dark">
            NP
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold text-slate-900 sm:text-base">
              Dr. Nikhil Patel
            </span>
            <span className="mt-0.5 block text-[10px] font-medium tracking-[0.12em] text-slate-500 uppercase sm:text-[11px]">
              Critical Care Specialist
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-4 xl:flex">
          {navigation.map(([label, target]) => (
            <a
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition duration-200 hover:bg-brand/10 hover:text-brand active:scale-95 active:bg-brand/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href={`#${target}`}
              key={target}
            >
              {label}
            </a>
          ))}
          <AppointmentLink />
        </div>

        <div className="relative xl:hidden" ref={mobileMenuRef}>
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
          >
            <svg
              aria-hidden="true"
              className={`h-5 w-5 ${isMenuOpen ? "hidden" : "block"}`}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
            <svg
              aria-hidden="true"
              className={`h-5 w-5 ${isMenuOpen ? "block" : "hidden"}`}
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
          {isMenuOpen && (
            <div
              className="absolute top-14 right-0 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10"
              id="mobile-navigation"
            >
              <div className="flex flex-col">
                {navigation.map(([label, target]) => (
                  <a
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition duration-200 hover:bg-brand/5 hover:text-brand active:scale-[0.98] active:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    href={`#${target}`}
                    key={target}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {label}
                  </a>
                ))}
                <AppointmentLink
                  className="mt-2 w-full"
                  onClick={() => setIsMenuOpen(false)}
                />
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
