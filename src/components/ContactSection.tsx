import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";

const ContactSection = () => {
  const filledOptionalChannels = [
    SITE.links.email
      ? {
          label: "E-mail",
          value: SITE.links.email,
          href: `mailto:${SITE.links.email}`,
          external: false,
        }
      : null,
    SITE.links.github
      ? {
          label: "GitHub",
          value: SITE.links.github,
          href: SITE.links.github,
          external: true,
        }
      : null,
    SITE.links.linkedin
      ? {
          label: "LinkedIn",
          value: SITE.links.linkedin,
          href: SITE.links.linkedin,
          external: true,
        }
      : null,
    SITE.links.resumePdf
      ? {
          label: "Currículo (PDF)",
          value: "Abrir documento",
          href: SITE.links.resumePdf,
          external: true,
        }
      : null,
  ].filter(Boolean) as Array<{
    label: string;
    value: string;
    href: string;
    external: boolean;
  }>;

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="scroll-mt-20 py-16 md:py-24 px-6 border-t border-[#DDD8CE]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2
            id="contato-heading"
            className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-4"
          >
            Contato
          </h2>
          <p className="text-base text-[#57534E] max-w-[65ch] leading-relaxed">
            Canais diretos para orçamentos e contato profissional.
          </p>
        </div>

        <ul className="border-t border-[#DDD8CE] divide-y divide-[#DDD8CE] max-w-2xl">
          <li>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-5 flex items-center justify-between gap-4 min-h-[56px] text-[#141413] hover:text-[#9A3412] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <MessageCircle
                  className="w-4 h-4 text-[#9A3412] shrink-0"
                  aria-hidden="true"
                />
                WhatsApp
              </span>
              <span className="flex items-center gap-2 font-mono text-sm tabular-nums text-[#57534E] group-hover:text-[#9A3412] transition-colors duration-150 ease-out">
                {SITE.phoneDisplay}
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </li>

          <li>
            <a
              href={SITE.phoneHref}
              className="group py-5 flex items-center justify-between gap-4 min-h-[56px] text-[#141413] hover:text-[#9A3412] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <Phone
                  className="w-4 h-4 text-[#9A3412] shrink-0"
                  aria-hidden="true"
                />
                Telefone
              </span>
              <span className="font-mono text-sm tabular-nums text-[#57534E] group-hover:text-[#9A3412] transition-colors duration-150 ease-out">
                {SITE.phoneDisplay}
              </span>
            </a>
          </li>

          {filledOptionalChannels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group py-5 flex items-center justify-between gap-4 min-h-[56px] text-[#141413] hover:text-[#9A3412] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
              >
                <span className="text-sm font-medium">{channel.label}</span>
                <span className="flex items-center gap-2 font-mono text-xs text-[#57534E] group-hover:text-[#9A3412] truncate">
                  {channel.value}
                  {channel.external && (
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContactSection;
