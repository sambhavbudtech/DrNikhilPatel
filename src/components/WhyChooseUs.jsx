import websiteData from "@/data/websiteData";
import Reveal from "@/components/Reveal";

const reasons = [
  `${websiteData.experienceYears}+ Years of Experience`,
  "Qualified Critical Care Specialist",
  "Advanced ICU Expertise",
  "Emergency Care Management",
  "Patient-Focused Approach",
  "Complex Case Management",
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0 text-brand"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="m8 12 2.5 2.5L16 9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="scroll-mt-20 overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 py-12 sm:py-16 lg:py-20"
      id="why-choose-us"
    >
      <div className="site-container grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative mx-auto h-[27rem] w-full max-w-[34rem] sm:h-[32rem]">
          <div
            aria-hidden="true"
            className="absolute top-8 right-4 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-80 sm:w-80"
          />

          <Reveal
            as="figure"
            className="group absolute top-0 right-[4%] h-[65%] w-[78%] overflow-hidden rounded-3xl border-[6px] border-white bg-sky-100 shadow-xl shadow-slate-900/10 sm:h-[68%]"
            delay={80}
          >
            <img
              alt="Caregiver holding a patient's hand"
              className="h-full w-full object-cover"
              loading="lazy"
              src={websiteData.images.patientCare}
            />
            <span aria-hidden="true" className="image-shimmer" />
          </Reveal>

          <Reveal
            as="figure"
            className="group absolute bottom-0 left-0 z-10 h-[66%] w-[72%] overflow-hidden rounded-3xl border-[6px] border-white bg-gradient-to-br from-emerald-50 to-sky-100 shadow-2xl shadow-slate-900/15"
            delay={160}
          >
            <img
              alt="Doctor in a white coat"
              className="h-full w-full object-contain object-bottom"
              loading="lazy"
              src={websiteData.images.doctorPortrait}
            />
            <span aria-hidden="true" className="image-shimmer" />
          </Reveal>

          <Reveal
            className="absolute top-[15%] left-0 z-20"
            delay={240}
          >
            <div className="animate-gentle-float rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-lg shadow-slate-900/10 backdrop-blur motion-reduce:animate-none">
              <p className="text-sm font-bold text-slate-900">
                {websiteData.experienceYears}+ years of experience
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Critical care medicine
              </p>
            </div>
          </Reveal>
        </div>

        <div className="max-w-2xl"> 
          <Reveal
            as="h2"
            className="font-serif text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            delay={80}
            id="why-choose-us-title"
          >
            Why Choose Dr. Nikhil Patel?
          </Reveal>

          <Reveal
            as="ul"
            className="mt-8 space-y-4 sm:mt-10 sm:space-y-5"
            delay={140}
          >
            {reasons.map((reason, index) => (
              <Reveal
                as="li"
                className="flex items-center gap-3 text-base font-medium text-slate-700 sm:text-lg"
                delay={index * 60}
                key={reason}
              >
                <CheckIcon />
                <span>{reason}</span>
              </Reveal>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
