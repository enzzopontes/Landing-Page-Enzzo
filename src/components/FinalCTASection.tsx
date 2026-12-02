import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site";

const FinalCTASection = () => {
  return (
    <section
      aria-labelledby="cta-final-heading"
      className="py-12 md:py-16 px-6 border-t border-[#DDD8CE]"
    >
      <div className="max-w-5xl mx-auto bg-[#EFECE6] border border-[#DDD8CE] px-6 py-10 sm:px-10 sm:py-14 md:px-14">
        <h2
          id="cta-final-heading"
          className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] text-[#141413] max-w-[20ch] mb-4"
        >
          Pronto para tirar seu projeto do papel?
        </h2>

        <p className="text-sm sm:text-base leading-relaxed text-[#57534E] max-w-[65ch] mb-8">
          Atendo diretamente pelo WhatsApp — seja para construir o site do seu
          negócio, automatizar tarefas com um bot ou conversar sobre demandas de
          desenvolvimento na sua equipe.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFECE6]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Conversar no WhatsApp
          </a>

          <p className="font-mono text-xs text-[#57534E]">
            Resposta em menos de 1 hora · Atendimento remoto
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
