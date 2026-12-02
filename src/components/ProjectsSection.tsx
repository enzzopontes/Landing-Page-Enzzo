import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SITE } from "@/lib/site";

const ProjectsSection = () => {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="scroll-mt-20 py-16 md:py-24 px-6 border-t border-[#DDD8CE]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2
            id="projetos-heading"
            className="font-serif text-4xl sm:text-5xl tracking-[-0.02em] text-[#141413] mb-4"
          >
            Projetos em produção
          </h2>
          <p className="text-base text-[#57534E] max-w-[65ch] leading-relaxed">
            Aplicações web, mobile e automações desenvolvidas e operadas em produção.
          </p>
        </div>

        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="border border-[#DDD8CE] bg-[#EFECE6] p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#DDD8CE]">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E]">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-[#9A3412]">
                  {project.status}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <h3 className="font-serif text-3xl sm:text-4xl tracking-[-0.02em] text-[#141413] mb-4">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#57534E] max-w-[65ch] mb-6">
                    {project.description}
                  </p>
                  <ul className="space-y-2 text-sm text-[#141413]">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span
                          className="font-mono text-xs text-[#9A3412] shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#DDD8CE] lg:pl-8 flex flex-col gap-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#57534E] mb-3">
                      Stack do projeto
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {project.techs.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 bg-[#F8F7F4] border border-[#DDD8CE] text-[#141413]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {(project.url || project.repoUrl) && (
                    <div className="pt-2 flex flex-col items-start gap-3">
                      {project.url && (
                        <div>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-sm bg-[#9A3412] text-[#F8F7F4] text-sm font-medium hover:bg-[#7C2D12] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFECE6]"
                          >
                            Acessar projeto
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                          <p className="font-mono text-xs text-[#57534E] mt-2 break-all">
                            {project.url}
                          </p>
                        </div>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 py-1 font-mono text-xs text-[#57534E] hover:text-[#9A3412] underline underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFECE6]"
                        >
                          Código no GitHub
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {SITE.links.github && (
          <div className="mt-6">
            <a
              href={SITE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A3412] hover:text-[#7C2D12] underline underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
            >
              Ver outros repositórios no GitHub
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
