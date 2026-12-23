import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectVideo({ video, title, subtitle, stack, position }: { video: NonNullable<ProjectItem["video"]>; title: string; subtitle: string; stack: string[]; position: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="w-full min-w-0">
      <div className={`relative mx-auto overflow-hidden bg-forest ${video.portrait ? "aspect-[9/16] w-full max-w-[400px]" : "min-h-[440px] w-full sm:aspect-video sm:min-h-[420px]"}`}>
        {playing ? (
          <iframe
            title={`Vídeo: ${title}`}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between gap-5 px-14 py-6 text-forest-foreground sm:px-12 sm:py-8">
            <div>
              <div className="flex items-start justify-between gap-3 font-mono-body text-xs text-lime-accent">
                <span>{subtitle}</span><span className="shrink-0">{position}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">{title}</h3>
            </div>
            <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Reproduzir vídeo: ${title}`}
            className="flex w-full flex-col items-center justify-center gap-3 text-forest-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-accent"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-lime-accent"><Play className="h-7 w-7" aria-hidden="true" /></span>
            <span className="font-display text-lg font-bold">Assistir à demonstração</span>
          </button>
            <div className="flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
              {stack.map((tech) => <span key={tech} className="border border-forest-foreground/30 px-2 py-1 font-mono-body text-xs text-forest-foreground">{tech}</span>)}
            </div>
          </div>
        )}
      </div>
      <a href={video.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 font-mono-body text-sm font-bold text-foreground underline underline-offset-4">
        Abrir no YouTube <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}