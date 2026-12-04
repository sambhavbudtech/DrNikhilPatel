import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import blogArticles from "@/data/blogData";

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) return {};
  return {
    title: `${article.title} | Dr. Nikhil Patel`,
    description: article.excerpt,
  };
}

function ArticleSection({ section, id }) {
  return (
    <section className="mt-10 first:mt-0" id={id}>
      {section.heading && (
        <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl">
          {section.heading}
        </h2>
      )}
      {section.paragraphs?.map((paragraph) => (
        <p
          className="mt-4 text-base leading-8 text-slate-600"
          key={paragraph}
        >
          {paragraph}
        </p>
      ))}
      {section.bullets && (
        <ul className="mt-5 space-y-3">
          {section.bullets.map((item) => (
            <li
              className="flex items-start gap-3 text-base leading-7 text-slate-600"
              key={item}
            >
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {section.steps && (
        <ol className="mt-5 space-y-4">
          {section.steps.map((step, index) => (
            <li
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              key={step.title}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-sm font-bold text-brand">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {section.trailingParagraphs?.map((paragraph) => (
        <p
          className="mt-4 text-base leading-8 text-slate-600"
          key={paragraph}
        >
          {paragraph}
        </p>
      ))}
      {section.subsections?.map((subsection) => (
        <div
          className="mt-7 border-l-2 border-brand/20 pl-5 sm:pl-6"
          key={subsection.heading}
        >
          <h3 className="font-serif text-xl font-bold text-slate-800">
            {subsection.heading}
          </h3>
          {subsection.paragraphs?.map((paragraph) => (
            <p
              className="mt-3 text-base leading-8 text-slate-600"
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
          {subsection.bullets && (
            <ul className="mt-4 space-y-3">
              {subsection.bullets.map((item) => (
                <li
                  className="flex items-start gap-3 text-base leading-7 text-slate-600"
                  key={item}
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {section.quote && (
        <blockquote className="mt-7 rounded-2xl border-l-4 border-brand bg-emerald-50/70 p-5 sm:p-6">
          <p className="font-serif text-lg leading-8 font-medium text-slate-800">
            “{section.quote}”
          </p>
          <cite className="mt-3 block text-sm font-semibold not-italic text-brand-dark">
            — {section.quoteBy}
          </cite>
        </blockquote>
      )}
    </section>
  );
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <>
      <Header />
      <main>
        <article>
          <div className="bg-gradient-to-br from-emerald-50 via-white to-sky-50 py-12 sm:py-16 lg:py-20">
            <div className="site-container">
              <div className="mx-auto max-w-5xl">
                <Link
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  href="/#blog"
                >
                  <span aria-hidden="true">←</span> Back to health insights
                </Link>
                <p className="mt-8 text-xs font-bold tracking-[0.18em] text-brand uppercase">
                  {article.category} <span className="mx-2">·</span>{" "}
                  {article.readingTime}
                </p>
                <h1 className="mt-4 max-w-5xl font-serif text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-5 max-w-5xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                  {article.excerpt}
                </p>
              </div>
              <div
                aria-label={article.imageAlt}
                className="mx-auto mt-10 aspect-[16/8] max-h-[34rem] max-w-5xl overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-emerald-100 via-slate-100 to-sky-100 shadow-xl shadow-slate-900/10"
                role="img"
                style={{
                  backgroundImage: `linear-gradient(135deg, rgb(16 185 129 / 12%), rgb(14 165 233 / 12%)), url("${article.image}")`,
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }}
              />
            </div>
          </div>

          <div className="site-container py-12 sm:py-16">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
              <div className="min-w-0">
                {article.sections.map((section, index) => (
                  <ArticleSection
                    key={`${section.heading || "intro"}-${index}`}
                    id={`article-section-${index}`}
                    section={section}
                  />
                ))}
                <aside className="mt-12 rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-6 text-white shadow-lg shadow-brand/20 sm:p-8">
                  <p className="text-xs font-bold tracking-[0.16em] text-white/75 uppercase">
                    Need expert guidance?
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-tight font-bold sm:text-3xl">
                    Speak with our care team
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
                    Get in touch to discuss your questions and next steps with
                    the hospital.
                  </p>
                  <Link
                    className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-dark transition hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    href="/#contact"
                  >
                    Contact us
                    <span aria-hidden="true">→</span>
                  </Link>
                </aside>
              </div>
              <aside className="h-fit rounded-3xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-28">
                <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
                  In this article
                </p>
                <ul className="mt-4 space-y-3">
                  {article.sections.map((section, index) =>
                    section.heading ? (
                      <li
                        className="text-sm leading-6 text-slate-600"
                        key={section.heading}
                      >
                        <Link
                          className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                          href={`#article-section-${index}`}
                        >
                          {section.heading}
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
                <Link
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  href="/#contact"
                >
                  Talk to our team <span aria-hidden="true">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
