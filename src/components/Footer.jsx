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
      className="border-t border-white/10 bg-slate-950 py-2 text-white sm:py-2"
      id="footer"
    >
      <div className="site-container">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
      <Reveal className="max-w-md">
  <a
    aria-label="Dr. Nikhil Patel, home"
    className="inline-flex items-center"
    href="#hero"
  >
    <img
      src="/dr-nikhil-patel-logo.webp"
      alt="Dr. Nikhil Patel - Critical Care Specialist"
      className="h-20 w-auto max-w-none object-contain"
    />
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
          </div>
        </div>

      </div>
    </footer>
  );
}
