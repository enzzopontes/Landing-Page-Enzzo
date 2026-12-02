import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { NAV_LINKS, SITE, getWhatsAppUrl } from "@/lib/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const whatsappHref = getWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4] border-b border-[#DDD8CE]">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <a
          href="#topo"
          className="font-mono text-sm font-medium tracking-tight text-[#141413] py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
        >
          enzzo<span className="text-[#9A3412]">.</span>dev
          <span className="sr-only"> — {SITE.name}</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#57534E] hover:text-[#141413] transition-colors duration-150 ease-out py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Orçamento
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={
            open ? "Fechar menu de navegação" : "Abrir menu de navegação"
          }
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#141413] hover:text-[#9A3412] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
        >
          {open ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className="md:hidden bg-[#F8F7F4] border-t border-[#DDD8CE]"
        >
          <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col divide-y divide-[#DDD8CE]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="min-h-[44px] flex items-center text-base text-[#141413] hover:text-[#9A3412] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 pb-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-2.5 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Solicitar orçamento
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
