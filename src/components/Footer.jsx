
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
      className="border-t border-slate-200 bg-white py-4 text-slate-800"
      id="footer"
    >
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          {/* Logo */}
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

          {/* Footer Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
              {footerLinks.map(([label, id]) => (
                <li key={id}>
                  <a
                    className="rounded-sm transition-colors hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
                    href={`#${id}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Phone */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              className="group inline-flex items-center gap-3 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
              href="tel:+918149959077"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5.5A2.5 2.5 0 0 1 5.5 3h2a1 1 0 0 1 .95.68l1.2 3.6a1 1 0 0 1-.46 1.2l-1.6.96a11 11 0 0 0 4.97 4.97l.96-1.6a1 1 0 0 1 1.2-.46l3.6 1.2a1 1 0 0 1 .68.95v2A2.5 2.5 0 0 1 16.5 19h-.5C9.37 19 4 13.63 4 7v-.5Z"
                  />
                </svg>
              </span>

              <span className="font-semibold tracking-wide text-slate-700 transition-colors group-hover:text-emerald-600">
                +91 81499 59077
              </span>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
