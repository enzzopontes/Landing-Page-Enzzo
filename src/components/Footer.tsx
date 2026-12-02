import { NAV_LINKS, SITE } from "@/lib/site";

const Footer = () => {
  return (
    <footer className="border-t border-[#DDD8CE] bg-[#F8F7F4] py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <p className="text-sm text-[#57534E]">
          © {new Date().getFullYear()} {SITE.name} — Desenvolvedor Web
        </p>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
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
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
