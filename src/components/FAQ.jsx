"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const questions = [
  {
    question:
      "When should I consult an ICU specialist or intensivist in Gandhinagar?",
    answer:
      "An ICU specialist or intensivist in Gandhinagar should be consulted when a patient requires continuous monitoring, advanced life support, or management of a life-threatening condition. Patients experiencing severe respiratory distress, cardiac emergencies, stroke, sepsis, organ failure, or serious complications may require ICU care. A qualified critical care doctor can assess the condition and determine the appropriate level of intensive care required.",
  },
  {
    question:
      "What role does an intensivist play in managing critically ill patients?",
    answer:
      "An intensivist specialises in treating patients with serious or life-threatening conditions requiring intensive monitoring and medical support. Dr. Nikhil Patel manages complex ICU cases involving cardiac emergencies, respiratory failure, infections, and multi-organ complications through specialised critical care management.",
  },
  {
    question:
      "What is Dr. Nikhil Patel's expertise in ventilator and ECMO management?",
    answer:
      "Dr. Nikhil B. Patel is an Emergency Critical Care Doctor in Gandhinagar. His specialised expertise includes advanced ventilator management and life-support systems for critically ill patients. His clinical interests include mechanical ventilation, ECMO (Extracorporeal Membrane Oxygenation), and respiratory support for patients with severe lung and respiratory complications. As a Critical Care Specialist in Gandhinagar, he manages complex cases requiring advanced respiratory support and intensive monitoring.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      aria-labelledby="faq-title"
      className="scroll-mt-20 bg-slate-50 py-12 sm:py-16 lg:py-20"
      id="faq"
    >
      <div className="site-container">
        <Reveal className="mb-9 text-center sm:mb-11">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
            Helpful information
          </p>
          <h2
            className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            id="faq-title"
          >
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Learn more about intensive care, intensivist support, and advanced
            respiratory care.
          </p>
        </Reveal>

        <div className="mx-auto max-w-4xl space-y-4">
          {questions.map(({ question, answer }, index) => (
            <Reveal
              as="article"
              className={`rounded-2xl border bg-white p-5 shadow-sm transition duration-200 sm:p-6 ${
                openIndex === index
                  ? "border-brand/25 shadow-md"
                  : "border-slate-200"
              }`}
              delay={index * 70}
              key={question}
            >
              <h3>
                <button
                  aria-controls={`faq-answer-${index}`}
                  aria-expanded={openIndex === index}
                  className="flex w-full items-start justify-between gap-5 rounded-lg text-left text-base leading-6 font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-lg sm:leading-7"
                  onClick={() =>
                    setOpenIndex((current) => (current === index ? null : index))
                  }
                  type="button"
                >
                  <span>{question}</span>
                  <span
                    className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                aria-hidden={openIndex !== index}
                className="faq-answer"
                data-open={openIndex === index}
                id={`faq-answer-${index}`}
                inert={openIndex !== index}
              >
                <div className="faq-answer__content">
                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600 sm:text-base">
                    {answer}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
