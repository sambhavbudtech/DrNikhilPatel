import Reveal from "@/components/Reveal";

export default function Recognised() {
  return (
    <section
      aria-labelledby="recognised-title"
      className="scroll-mt-20"
      id="recognised"
    >
      <div className="site-container py-12 sm:py-16">
        <Reveal as="h2" id="recognised-title">
          Recognised
        </Reveal>
      </div>
    </section>
  );
}
