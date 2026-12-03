import websiteData from "@/data/websiteData";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50"
      id="hero"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-36 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-emerald-200/25 blur-3xl"
      />

      <div className="site-container relative mx-auto grid min-h-[min(42rem,calc(100svh-5rem))] items-center gap-8 pt-12 pb-0 sm:pt-16 md:grid-cols-[1.2fr_0.8fr] md:gap-4 md:pt-8">
        <Reveal
          as="div"
          className="relative z-10 max-w-3xl animate-fade-up motion-reduce:animate-none"
        > 

          <h1
            className="max-w-3xl font-serif text-[clamp(2.65rem,5vw,4.25rem)] leading-[1.06] font-bold tracking-[-0.045em] text-slate-900"
            id="hero-title"
          >
            Critical Care
            <span className="block text-brand">in Gandhinagar</span>
          </h1>

          <p className="mt-5 text-lg font-semibold text-slate-700 sm:text-xl">
            Dr. Nikhil Patel
            <span className="mx-2 text-brand/60">|</span>
            Critical Care Specialist
          </p>

          <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
            <p>
              Dr. Nikhil is a Critical Care Specialist and Chief Intensivist at Advanced Superspeciality Hospital, Gandhinagar. With over{" "}
              {websiteData.experienceYears} years
              of experience in critical care medicine, he specialises in
              managing critically ill patients who require advanced medical
              attention, continuous monitoring, and specialised ICU care.
            </p>
            <p>
              As the Founder of Advanced Superspeciality Hospital, Dr. Nikhil
              Patel plays a key role in delivering specialised ICU care,
              managing complex medical conditions, and handling critical
              emergencies.
            </p>
          </div>

          <div className="mt-8  flex flex-wrap items-center gap-3">
            <Button
              href="#contact"
            >
              Book Appointment 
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
            <Button
              variant="secondary"
              href="#areas-of-expertise"
            >
              Explore Expertise
            </Button>
          </div> 
        </Reveal>

        <Reveal
          as="div"
          className="relative isolate mx-auto flex w-full max-w-[34rem] items-end justify-center self-end animate-fade-up motion-reduce:animate-none [animation-delay:160ms] md:min-h-[30rem] lg:min-h-[39rem]"
          delay={120}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 z-0 aspect-square w-[82%] -translate-x-1/2 rounded-[100%_100%_0_0] bg-brand/45"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 z-0 aspect-square w-[70%] -translate-x-1/2 rounded-[100%_100%_0_0] border border-brand/45"
          />
          <img
            alt="Portrait of a doctor in a white coat"
            className="hero-portrait relative z-20 h-[22rem] w-100 object-contain object-bottom drop-shadow-[0_20px_28px_rgba(15,23,42,0.12)] sm:h-[28rem] md:h-[30rem] lg:h-[39rem]"
            loading="lazy"
            src={websiteData.images.doctorPortrait}
          />
          <Reveal
            as="div"
            className="absolute right-0 bottom-8 z-20 hidden max-w-[15rem] sm:block lg:right-1"
            delay={220}
          >
            <div className="animate-gentle-float rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl shadow-slate-900/10 backdrop-blur-md motion-reduce:animate-none">
              <p className="text-sm font-bold text-slate-900">
                Chief Intensivist
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Advanced Superspeciality Hospital
              </p>
            </div>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
