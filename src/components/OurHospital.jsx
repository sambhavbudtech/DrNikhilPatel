import websiteData from "@/data/websiteData";
import Reveal from "@/components/Reveal";

export default function OurHospital() {
  return (
    <section
      aria-labelledby="our-hospital-title"
      className="scroll-mt-20 overflow-hidden bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/70 py-12 sm:py-16 lg:py-20"
      id="our-hospital"
    >
      <div className="site-container grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal
          as="figure"
          className="relative mx-auto w-full max-w-2xl"
          delay={80}
        >
          <div
            aria-hidden="true"
            className="absolute -top-5 -left-5 h-28 w-28 rounded-tl-[3rem] border-l-2 border-t-2 border-brand/30 sm:-top-6 sm:-left-6 sm:h-36 sm:w-36"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-2xl shadow-slate-900/10 sm:aspect-[5/4]">
            <img
              alt="Interior of a modern hospital"
              className="h-full w-full object-cover"
              loading="lazy"
              src={websiteData.images.hospital}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
            <figcaption className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
              <p className="font-semibold text-slate-900">
                Advanced Superspeciality Hospital
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Gandhinagar, Gujarat
              </p>
            </figcaption>
          </div>
        </Reveal>

        <div className="max-w-3xl">
          <Reveal
            as="p"
            className="mb-3 text-xs font-bold tracking-[0.18em] text-brand uppercase"
          >
            Advanced Superspeciality Hospital
          </Reveal>
          <Reveal
            as="h2"
            className="font-serif text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            delay={80}
            id="our-hospital-title"
          >
            Our Hospital
          </Reveal>
          <Reveal
            as="p"
            className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8"
            delay={150}
          >
            Advanced Superspeciality Hospital is a trusted healthcare
            destination in Gandhinagar, bringing together experienced medical
            professionals, advanced technology and specialised treatment
            facilities. With well-equipped ICU facilities, multidisciplinary
            medical services and round-the-clock critical care support, the
            hospital is equipped to handle complex medical conditions and
            emergencies. From diagnosis and treatment to intensive care
            management, every department works together to address diverse
            healthcare needs.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
