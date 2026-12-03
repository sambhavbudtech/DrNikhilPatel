import Reveal from "@/components/Reveal";

const footerLinks = [
  ["Expertise", "areas-of-expertise"],
  ["Critical Care", "critical-care"],
  ["Hospital", "our-hospital"],
  ["FAQs", "faq"],
  ["Contact", "contact"],
];

export default function Footer() {
  return (
    <footer
      className="border-t border-white/10 bg-slate-950 py-10 text-white sm:py-12"
      id="footer"
    >
      <div className="site-container">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Reveal className="max-w-sm">
            <a
              className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
              href="#hero"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/15 text-sm font-bold text-emerald-300">
                NP
              </span>
              <span>
                <span className="block font-semibold">Dr. Nikhil Patel</span>
                <span className="mt-1 block text-xs text-slate-400">
                  Critical Care Specialist · Gandhinagar
                </span>
              </span>
            </a>
          </Reveal>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-300">
              {footerLinks.map(([label, id]) => (
                <li key={id}>
                  <a
                    className="rounded-sm transition hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
                    href={`#${id}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <a
              className="rounded-sm transition hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
              href="tel:+918149959077"
            >
              +91 81499 59077
            </a>
            <a
              className="rounded-sm transition hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
              href="mailto:it@advancedhospital.co.in"
            >
              Email hospital
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
