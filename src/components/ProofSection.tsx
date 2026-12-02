import { PROOFS } from "@/lib/site";

const ProofSection = () => {
  return (
    <section
      id="numeros"
      aria-label="Resumo técnico e atendimento"
      className="scroll-mt-20 border-y border-[#DDD8CE] bg-[#F8F7F4]"
    >
      <div className="max-w-5xl mx-auto px-6">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DDD8CE] border-x border-[#DDD8CE]">
          {PROOFS.map((proof) => (
            <div key={proof.label} className="bg-[#F8F7F4] px-5 py-6">
              <dt className="font-mono text-xs text-[#57534E] mb-1.5">
                {proof.label}
              </dt>
              <dd className="font-serif text-2xl sm:text-[1.65rem] leading-tight text-[#141413] tabular-nums">
                {proof.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default ProofSection;
