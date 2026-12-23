import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectVideo } from "@/components/ProjectVideo";
import {
  CATEGORIES,
  PROJECTS_BY_CATEGORY,
  type CategoryTab,
} from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projetos" className="scroll-mt-32 py-16 md:scroll-mt-28 md:py-24">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <h2 className="heading-shadow font-display text-4xl font-bold text-foreground sm:text-5xl md:text-6xl">
          Projetos
        </h2>
        <span className="h-2 w-16 shrink-0 bg-lime-accent" aria-hidden="true" />
      </div>
      <div className="mt-12 space-y-20 sm:mt-16 md:space-y-28">
        {CATEGORIES.map((category) => <CategoryProjects key={category.id} category={category} />)}
      </div>
    </section>
  );
}

function CategoryProjects({ category }: { category: CategoryTab }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const projects = PROJECTS_BY_CATEGORY[category.id];
  const total = projects.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const prevIndex = total > 0 ? (safeIndex - 1 + total) % total : 0;
  const nextIndex = total > 0 ? (safeIndex + 1) % total : 0;

  const activeProject = projects[safeIndex];
  const prevProject = projects[prevIndex];
  const nextProject = projects[nextIndex];

  const handlePrev = () => {
    if (total === 0) return;
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setActiveIndex((current) => (current + 1) % total);
  };

  return (
    <section aria-labelledby={`projects-${category.id}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h3 id={`projects-${category.id}`} className="heading-shadow font-display text-3xl font-bold text-foreground sm:text-4xl">
          {category.label}
        </h3>
        <div className="mt-4 h-1 w-16 bg-lime-accent" aria-hidden="true" />
      </div>

      <div
        className="relative mt-10 overflow-hidden sm:mt-14"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") handlePrev();
          if (event.key === "ArrowRight") handleNext();
        }}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-4 px-4 sm:gap-6 sm:px-8 lg:gap-10">
          {prevProject && !activeProject?.video && !activeProject?.image && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Ver projeto anterior: ${prevProject.title}`}
              className="hidden h-[300px] w-[200px] shrink-0 flex-col justify-end bg-forest p-6 text-left text-forest-foreground/85 transition-opacity hover:opacity-95 lg:flex xl:h-[360px] xl:w-[280px]"
            >
              <span className="font-mono-body text-xs uppercase tracking-wider text-lime-accent">
                Anterior
              </span>
              <span className="mt-2 font-display text-xl font-bold leading-snug text-forest-foreground">
                {prevProject.title}
              </span>
            </button>
          )}

          <div className="relative flex w-full max-w-[700px] items-center">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Projeto anterior"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-lime-accent bg-forest text-forest-foreground shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent sm:-left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {activeProject?.video ? (
              <ProjectVideo
                key={activeProject.id}
                video={activeProject.video}
                title={activeProject.title}
                subtitle={activeProject.subtitle}
                stack={activeProject.stack}
                position={`${String(safeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
              />
            ) : activeProject?.image ? (
              <article aria-live="polite" className="w-full overflow-hidden bg-forest text-forest-foreground">
                <img
                  src={activeProject.image.url}
                  alt={activeProject.image.alt}
                  width={activeProject.image.width ?? 768}
                  height={activeProject.image.height ?? 1024}
                  loading="lazy"
                  style={{ aspectRatio: `${activeProject.image.width ?? 768} / ${activeProject.image.height ?? 1024}` }}
                  className="max-h-[560px] w-full object-contain"
                />
                <div className="space-y-5 px-14 py-6 sm:px-10">
                  <div className="flex flex-wrap justify-between gap-3 font-mono-body text-xs font-bold">
                    <span>{activeProject.subtitle}</span>
                    <span className="whitespace-nowrap">{String(safeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold sm:text-3xl">{activeProject.title}</h3>
                  <div aria-label="Tecnologias utilizadas" className="flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span key={tech} className="border border-lime-accent/40 px-3 py-1 font-mono-body text-xs">{tech}</span>
                    ))}
                  </div>
                </div>
              </article>
            ) : activeProject && (
              <article
                aria-live="polite"
                className="flex min-h-[280px] w-full flex-col justify-between bg-sage px-14 py-8 text-foreground sm:min-h-[340px] sm:px-14 sm:py-10 md:min-h-[380px]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-body text-xs font-bold uppercase tracking-widest text-foreground/80">
                    {activeProject.subtitle}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-mono-body text-sm font-bold text-foreground">
                    {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                </div>

                <div className="my-6">
                  <h3 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                    {activeProject.title}
                  </h3>
                  <div className="mt-4 h-1 w-16 bg-lime-accent" aria-hidden="true" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-forest px-3 py-1 font-mono-body text-xs font-medium text-forest-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            )}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo projeto"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-lime-accent bg-forest text-forest-foreground shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent sm:-right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {nextProject && !activeProject?.video && !activeProject?.image && (
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Ver próximo projeto: ${nextProject.title}`}
              className="hidden h-[300px] w-[200px] shrink-0 flex-col justify-end bg-forest p-6 text-left text-forest-foreground/85 transition-opacity hover:opacity-95 lg:flex xl:h-[360px] xl:w-[280px]"
            >
              <span className="font-mono-body text-xs uppercase tracking-wider text-lime-accent">
                Próximo
              </span>
              <span className="mt-2 font-display text-xl font-bold leading-snug text-forest-foreground">
                {nextProject.title}
              </span>
            </button>
          )}
        </div>
      </div>

      {activeProject && (
        <div className="mx-auto mt-8 max-w-4xl px-5 sm:mt-10 sm:px-8">
          <p className="font-mono-body text-base font-medium leading-relaxed text-foreground sm:text-lg md:text-xl">
            {activeProject.description}
          </p>
          {activeProject.highlights && (
            <div className="mt-6 space-y-5">
              {activeProject.highlights.map((group) => (
                <div key={group.title}>
                  <h4 className="font-display text-xl font-bold text-foreground">{group.title}</h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 font-mono-body text-base leading-relaxed text-foreground">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}