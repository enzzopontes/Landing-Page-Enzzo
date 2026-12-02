import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, getWhatsAppUrl } from "@/lib/site";

const FAQSection = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 py-16 md:py-24 px-6 border-t border-[#DDD8CE]"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <h2
            id="faq-heading"
            className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-4"
          >
            Perguntas frequentes
          </h2>
          <p className="text-base text-[#57534E] max-w-[35ch] leading-relaxed mb-6">
            Dúvidas comuns sobre valores, prazos e como conduzo cada projeto.
          </p>
          <a
            href={getWhatsAppUrl("Olá Enzzo, tenho uma dúvida!")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#9A3412] hover:text-[#7C2D12] underline underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
          >
            Me chamar no WhatsApp
          </a>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-[#DDD8CE]">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`item-${i}`}
                className="border-b border-[#DDD8CE]"
              >
                <AccordionTrigger className="py-5 text-left text-base sm:text-lg font-medium text-[#141413] hover:text-[#9A3412] hover:no-underline transition-colors duration-150 ease-out min-h-[44px] gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]">
                  <span>{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0 text-sm sm:text-base leading-relaxed text-[#57534E] max-w-[65ch]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
