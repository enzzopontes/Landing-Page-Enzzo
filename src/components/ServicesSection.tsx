import { SERVICES } from "@/lib/site";

const ServicesSection = () => {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="scroll-mt-20 py-16 md:py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2
            id="servicos-heading"
            className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-4"
          >
            O que eu desenvolvo
          </h2>
          <p className="text-base text-[#57534E] max-w-[65ch] leading-relaxed">
            Soluções digitais diretas para negócios que precisam vender online e
            equipes que buscam código limpo e entrega confiável.
          </p>
        </div>

        <ol className="border-t border-[#DDD8CE] divide-y divide-[#DDD8CE]">
          {SERVICES.map((service) => (
            <li
              key={service.number}
              className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
            >
              <span className="md:col-span-2 font-mono text-xs tabular-nums text-[#9A3412]">
                {service.number}
              </span>
              <h3 className="md:col-span-4 text-lg md:text-xl font-medium text-[#141413]">
                {service.title}
              </h3>
              <p className="md:col-span-6 text-sm sm:text-base leading-relaxed text-[#57534E] max-w-[65ch]">
                {service.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ServicesSection;
