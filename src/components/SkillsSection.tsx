import { CATEGORIES, SKILLS_BY_CATEGORY } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="habilidades" className="scroll-mt-32 pt-16 md:scroll-mt-28 md:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-6">
          <h2 className="heading-shadow font-display text-4xl font-bold text-foreground sm:text-5xl md:text-6xl">
            Habilidades
          </h2>
          <span className="h-2 w-16 shrink-0 bg-lime-accent" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-10 bg-sage py-12 sm:mt-14 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-5 sm:space-y-16 sm:px-8">
          {CATEGORIES.map((category) => (
            <section key={category.id} aria-labelledby={`skills-${category.id}`}>
              <h3
                id={`skills-${category.id}`}
                className="heading-shadow font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                {category.label}
              </h3>
              <div className="mt-4 h-1 w-16 bg-lime-accent" aria-hidden="true" />
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {SKILLS_BY_CATEGORY[category.id].map((group) => (
                  <div
                    key={group.title}
                    className="border-l-4 border-lime-accent bg-forest/95 p-6 text-forest-foreground"
                  >
                    <h4 className="font-display text-2xl font-bold">{group.title}</h4>
                    <ul className="mt-4 space-y-2.5 font-mono-body text-sm sm:text-base">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <span className="h-1.5 w-4 shrink-0 bg-lime-accent" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
