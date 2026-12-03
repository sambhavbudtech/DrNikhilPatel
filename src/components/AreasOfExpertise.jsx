import Reveal from "@/components/Reveal";
import Button from "@/components/Button";

const expertiseAreas = [
  {
    title: "Critical Care Medicine",
    description:
      "Specialised management of critically ill patients, including multi-organ failure, complex ICU cases and post-operative complications.",
    icon: "monitor",
  },
  {
    title: "Emergency Medicine",
    description:
      "Management of critical emergencies involving cardiac arrest, stroke, seizures, respiratory failure, trauma and septic shock, with timely assessment and emergency intervention.",
    icon: "emergency",
  },
  {
    title: "Advanced Medical Conditions",
    description:
      "Critical management of complex medical conditions involving diabetes, cardiovascular diseases, pancreatitis, pulmonary disorders and acute kidney injury.",
    icon: "medical",
  },
  {
    title: "Infectious Diseases",
    description:
      "Specialised management of severe viral, bacterial and vector-borne infections, including dengue, malaria, COVID-19, pneumonia, sepsis and hospital-acquired infections.",
    icon: "infection",
  },
  {
    title: "Advanced Life Support Systems",
    description:
      "Expertise in managing advanced life-support interventions, including ECMO, mechanical ventilation, dialysis, invasive hemodynamic monitoring and cardiovascular support.",
    icon: "lungs",
    wide: true,
  },
];

function ExpertiseIcon({ name }) {
  const iconPaths = {
    monitor: (
      <>
        <rect height="14" rx="2" width="18" x="3" y="4" />
        <path d="M8 21h8m-4-3v3M6.5 11h2l1.5-3 2.5 6 1.5-3H18" />
      </>
    ),
    emergency: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="M5 12h3l2-3 3.5 6 2-3H19" />
      </>
    ),
    medical: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v8m-4-4h8" />
      </>
    ),
    infection: (
      <>
        <circle cx="12" cy="12" r="5" />
        <path d="M12 2v3m0 14v3M4.93 4.93l2.12 2.12m9.9 9.9 2.12 2.12M2 12h3m14 0h3M4.93 19.07l2.12-2.12m9.9-9.9 2.12-2.12" />
        <circle cx="10" cy="11" r=".7" />
        <circle cx="14" cy="13" r=".7" />
      </>
    ),
    lungs: (
      <>
        <path d="M12 11v10m0-10c-1.6-3.1-3.1-5-4.8-5C5.4 6 4 8.6 4 12v5c0 2 2 3 3.7 2.2L12 17m0-6c1.6-3.1 3.1-5 4.8-5C18.6 6 20 8.6 20 12v5c0 2-2 3-3.7 2.2L12 17" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function AreasOfExpertise() {
  return (
    <section
      aria-labelledby="areas-of-expertise-title"
      className="scroll-mt-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 py-12 sm:py-16 lg:py-20"
      id="areas-of-expertise"
    >
      <div className="site-container grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <Reveal className="max-w-xl lg:sticky lg:top-28">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase">
            Specialised care
          </p>
          <h2
            className="font-serif text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            id="areas-of-expertise-title"
          >
            Areas of Expertise
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Specialised assessment and management across critical emergencies,
            complex medical conditions, infections, and advanced life-support
            systems.
          </p>
          <Button
            className="mt-7 capitalize"
            href="#contact"
            variant="secondary"
          >
            Contact Us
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
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {expertiseAreas.map((area, index) => (
            <Reveal
              as="article"
              className={`group flex h-full items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg hover:shadow-brand/5 sm:p-6 ${area.wide ? "sm:col-span-2" : ""}`}
              delay={index * 80}
              key={area.title}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand/15">
                <ExpertiseIcon name={area.icon} />
              </span>
              <div>
                <h3 className="text-base leading-snug font-semibold text-slate-900 sm:text-lg">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {area.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
