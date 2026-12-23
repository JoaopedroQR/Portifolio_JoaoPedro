import { createFileRoute } from "@tanstack/react-router";
import { ProjectsSection } from "@/components/ProjectsSection";
import profilePhoto from "@/assets/profile-photo.png";
import { SkillsSection } from "@/components/SkillsSection";
import { ABOUT_BIO, CONTACTS, NAV_ITEMS } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JoaoPedro_QR — Portfólio" },
      {
        name: "description",
        content:
          "Portfólio de João Pedro Queiroz — Engenharia de Computação (IFCE), projetos de Metaverso, Sistemas Embarcados e Mobile.",
      },
      { property: "og:title", content: "JoaoPedro_QR — Portfólio" },
      {
        property: "og:description",
        content:
          "Portfólio de João Pedro Queiroz — Engenharia de Computação (IFCE), projetos de Metaverso, Sistemas Embarcados e Mobile.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ContactIcon({ id }: { id: (typeof CONTACTS)[number]["id"] }) {
  if (id === "github") {
    return (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.65 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.65 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55C9.611 15.89 9.35726 16.2954 9.19531 16.74C9.03335 17.1845 8.96681 17.6581 9 18.13V22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 2H17C19.7614 2 22 4.23858 22 7V17C22 19.7614 19.7614 22 17 22H7C4.23858 22 2 19.7614 2 17V7C2 4.23858 4.23858 2 7 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5932 15.1514 13.8416 15.5297C13.0901 15.9079 12.2385 16.0396 11.4078 15.9059C10.5771 15.7723 9.80977 15.3801 9.21485 14.7852C8.61993 14.1902 8.22774 13.4229 8.09408 12.5922C7.96042 11.7615 8.09208 10.9099 8.47034 10.1584C8.8486 9.40685 9.4542 8.79374 10.201 8.40624C10.9478 8.01874 11.7978 7.87659 12.63 8C13.4789 8.12588 14.2649 8.52146 14.8717 9.1283C15.4785 9.73515 15.8741 10.5211 16 11.37Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 6.5H17.51"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 9H6V21H2V9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 4C6 5.10457 5.10457 6 4 6C2.89543 6 2 5.10457 2 4C2 2.89543 2.89543 2 4 2C5.10457 2 6 2.89543 6 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="header-surface sticky top-0 z-30 rounded-b-[20px] bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-4 md:h-24 md:flex-row md:py-0 md:px-10">
          <a
            href="#sobre-mim"
            className="heading-shadow font-display text-2xl font-bold text-foreground sm:text-3xl"
          >
            JoaoPedro_QR
          </a>

          <nav aria-label="Navegação principal" className="w-full md:w-auto">
            <ul className="flex flex-wrap items-center justify-center md:h-24 md:flex-nowrap">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.href}
                  className="md:flex md:h-full md:items-center md:border-l md:border-foreground/60"
                >
                  <a
                    href={item.href}
                    className="block px-2.5 py-1 font-nav text-sm font-bold text-foreground transition-colors hover:text-sage-solid sm:px-5 sm:py-1.5 sm:text-lg lg:px-6 lg:text-xl"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section
          id="sobre-mim"
          className="scroll-mt-32 mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-16 sm:px-8 md:scroll-mt-28 md:pt-20 md:pb-24 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-16"
        >
          <div className="photo-frame-shadow relative mx-auto aspect-square w-full max-w-[440px] rounded-[40px] bg-sage">
            <span
              className="absolute top-[7%] left-[7%] h-[66%] w-1 bg-lime-accent"
              aria-hidden="true"
            />

            <img
              src={profilePhoto}
              alt="Foto de perfil de João Pedro Queiroz"
              className="absolute top-0 right-0 h-[79%] w-[79%] rounded-[40px] object-cover"
            />

            <div
              className="absolute bottom-[8%] left-[21%] right-[12%] flex flex-col gap-4"
              aria-hidden="true"
            >
              <span className="h-px w-4/5 bg-forest" />
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-12 bg-lime-accent" />
                <span className="h-1.5 w-5 bg-forest" />
                <span className="h-1.5 w-5 bg-forest" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-6">
              <h1 className="heading-shadow font-display text-4xl font-bold text-foreground sm:text-5xl md:text-6xl">
                Sobre mim
              </h1>
              <span className="h-2 w-16 shrink-0 bg-lime-accent" aria-hidden="true" />
            </div>

            <div className="mt-5 h-0.5 w-full max-w-lg bg-lime-accent" aria-hidden="true" />

            <p className="mt-6 font-mono-body text-base leading-relaxed text-foreground sm:text-lg md:text-xl">
              {ABOUT_BIO}
            </p>
          </div>
        </section>

        <ProjectsSection />
        <SkillsSection />
      </main>

      <footer id="contatos" className="bg-forest py-10 text-forest-foreground sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <h2 className="heading-shadow font-display text-4xl font-bold sm:text-5xl md:text-6xl">
            Contatos
          </h2>

          <ul className="space-y-3">
            {CONTACTS.map((contact) => (
              <li key={contact.id}>
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-4 font-display text-xl font-bold text-forest-foreground transition-colors hover:text-lime-accent sm:text-2xl"
                >
                  <ContactIcon id={contact.id} />
                  <span>{contact.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
