import { ArrowRight, MessageCircle } from "lucide-react";
import { HOW_IT_WORKS_STEPS, getWhatsAppUrl } from "@/lib/site";

const HowItWorksSection = () => {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="scroll-mt-20 py-16 md:py-24 px-6 border-t border-[#DDD8CE]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2
            id="como-funciona-heading"
            className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-4"
          >
            Como funciona
          </h2>
          <p className="text-base text-[#57534E] max-w-[65ch] leading-relaxed">
            Processo simples e transparente para tirar seu projeto do papel sem
            burocracia.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-12">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="border-t border-[#DDD8CE] pt-6 flex flex-col"
            >
              <span className="font-mono text-xs tabular-nums text-[#9A3412] mb-3">
                {step.number}
              </span>
              <h3 className="text-lg font-medium text-[#141413] mb-2">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#57534E] max-w-[65ch]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Vamos começar agora
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
