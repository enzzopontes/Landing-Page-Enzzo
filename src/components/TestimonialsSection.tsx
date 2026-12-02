import { TESTIMONIAL } from "@/lib/site";

const TestimonialsSection = () => {
  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className="scroll-mt-20 py-16 md:py-24 px-6 border-t border-[#DDD8CE]"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="depoimentos-heading"
          className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-10"
        >
          Depoimento
        </h2>

        <figure className="max-w-3xl">
          <blockquote className="border-l-2 border-[#9A3412] pl-6 sm:pl-8 py-1">
            <p className="font-serif text-2xl sm:text-[2rem] leading-[1.3] text-[#141413]">
              “{TESTIMONIAL.quote}”
            </p>
          </blockquote>
          <figcaption className="mt-5 pl-6 sm:pl-8 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="text-sm font-medium text-[#141413]">
              {TESTIMONIAL.author}
            </span>
            <span className="font-mono text-xs text-[#57534E]">
              {TESTIMONIAL.role}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default TestimonialsSection;
