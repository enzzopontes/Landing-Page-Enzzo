import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413] flex items-center justify-center px-6">
      <main className="max-w-md w-full border border-[#DDD8CE] bg-[#EFECE6] p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3412] tabular-nums mb-3">
          Erro 404
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-4">
          Página não encontrada
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#57534E] max-w-[65ch] mb-8">
          O endereço acessado não existe ou foi movido. Volte para a página inicial para ver meu portfólio e canais de contato.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFECE6]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Voltar para o início
        </Link>
      </main>
    </div>
  );
};

export default NotFound;
