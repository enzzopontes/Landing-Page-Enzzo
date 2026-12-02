import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE, STACK, getWhatsAppUrl } from "@/lib/site";

interface TechnicalLinkRow {
  label: string;
  href: string;
  external?: boolean;
}

const HeroSection = () => {
  const technicalLinks: TechnicalLinkRow[] = [
    SITE.links.github
      ? {
          label: "GitHub",
          href: SITE.links.github,
          external: true,
        }
      : null,
    SITE.links.linkedin
      ? {
          label: "LinkedIn",
          href: SITE.links.linkedin,
          external: true,
        }
      : null,
    SITE.links.resumePdf
      ? {
          label: "Currículo",
          href: SITE.links.resumePdf,
          external: true,
        }
      : null,
    SITE.links.email
      ? {
          label: "E-mail",
          href: `mailto:${SITE.links.email}`,
        }
      : null,
  ].filter(Boolean) as TechnicalLinkRow[];

  return (
    <section
      aria-labelledby="hero-heading"
      className="py-14 sm:py-20 md:py-24 px-6"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs text-[#57534E] mb-5">
            {SITE.name} · {SITE.role}
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] leading-[1.03] tracking-[-0.02em] text-[#141413] mb-6"
          >
            Sites e sistemas web{" "}
            <em className="italic text-[#9A3412]">sob medida</em> para colocar
            seu negócio no ar.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#57534E] max-w-[65ch] mb-8">
            Desenvolvo aplicações web, apps mobile e bots para Discord usando
            Next.js, React, React Native, Node.js e Supabase. Atendimento direto
            comigo — do levantamento inicial até a entrega em produção.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Solicitar orçamento
            </a>

            <a
              href="#projetos"
              className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-sm border border-[#DDD8CE] bg-transparent text-[#141413] text-sm font-medium hover:bg-[#EFECE6] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
            >
              Ver projetos em produção
              <ArrowRight
                className="w-4 h-4 text-[#57534E] transition-transform duration-150 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          aria-label="Stack técnica e perfis"
          className="lg:col-span-5 border border-[#DDD8CE] bg-[#EFECE6] p-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E] mb-4">
            Stack utilizada
          </p>

          <ul className="flex flex-wrap gap-2 mb-6" aria-label="Tecnologias">
            {STACK.map((tech) => (
              <li
                key={tech}
                className="font-mono text-xs px-2.5 py-1 bg-[#F8F7F4] border border-[#DDD8CE] text-[#141413]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="border-t border-[#DDD8CE] pt-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#57534E] mb-3">
              Links técnicos
            </p>
            <dl className="divide-y divide-[#DDD8CE]">
              {technicalLinks.map((item) => (
                <div
                  key={item.label}
                  className="py-2.5 flex items-center justify-between gap-4 text-xs"
                >
                  <dt className="text-[#57534E] font-medium shrink-0">
                    {item.label}
                  </dt>
                  <dd className="text-right min-w-0 truncate">
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 font-mono text-[#9A3412] hover:text-[#7C2D12] underline underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFECE6]"
                    >
                      Acessar
                      {item.external && (
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default HeroSection;
