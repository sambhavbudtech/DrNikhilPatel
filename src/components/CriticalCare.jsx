import websiteData from "@/data/websiteData";
import Reveal from "@/components/Reveal";

const metrics = [
  {
    value: `${websiteData.experienceYears}+`,
    label: "Years of Experience",
    icon: "clock",
    tone: "bg-sky-50 text-sky-500",
  },
  {
    value: "2000+",
    label: "Happy Patients",
    icon: "patients",
    tone: "bg-emerald-50 text-brand",
  },
  {
    value: "100+",
    label: "ICU Patients Discharged",
    icon: "discharged",
    tone: "bg-amber-50 text-amber-500",
  },
  {
    value: "NMC",
    label: "Certified Degree Holder",
    icon: "credential",
    tone: "bg-rose-50 text-rose-500",
  },
];

function MetricIcon({ name }) {
  const paths = {
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    patients: (
      <>
        <path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.3Z" />
        <path d="M8.5 11.5h2l1.2-2 2 4 1.2-2h1.6" />
      </>
    ),
    discharged: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m8.5 12 2.3 2.3 4.8-4.8" />
      </>
    ),
    credential: (
      <>
        <path d="M12 3 19 6v5.5c0 4.2-2.8 7.5-7 9.5-4.2-2-7-5.3-7-9.5V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-10 w-10"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

export default function CriticalCare() {
  return (
    <section
      aria-labelledby="critical-care-title"
      className="scroll-mt-20 bg-white py-12 sm:py-16 lg:py-20"
      id="critical-care"
    >
      <div className="site-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-3xl"> 
          <Reveal
            as="h2"
            className="font-serif text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            delay={80}
            id="critical-care-title"
          >
            Critical Care Expertise
          </Reveal>
          <Reveal
            as="p"
            className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8"
            delay={150}
          >
            Dr. Nikhil B. Patel is the first NMC-certified degree holder in
            Critical Care Medicine in Gandhinagar. As an ICU specialist in
            Gandhinagar, his clinical expertise includes managing
            life-threatening medical and surgical conditions, poisoning cases,
            and polytrauma requiring intensive care.
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {metrics.map((metric, index) => (
            <Reveal
              as="article"
              className={`flex min-h-52 flex-col items-center justify-center rounded-xl border border-slate-100 bg-white px-3 py-5 text-center shadow-[0_12px_40px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 sm:min-h-60 sm:rounded-2xl sm:px-5 sm:py-7 ${index % 2 === 0 ? "lg:relative lg:-top-6" : ""}`}
              delay={index * 100}
              key={metric.label}
            >
              <span className={`mb-3 grid h-16 w-16 place-items-center rounded-full ${metric.tone}`}>
                <MetricIcon name={metric.icon} />
              </span>
              <p className="font-serif text-3xl font-bold tracking-tight text-[#173b71] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 max-w-40 text-xs leading-5 text-slate-500 sm:text-sm">
                {metric.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
