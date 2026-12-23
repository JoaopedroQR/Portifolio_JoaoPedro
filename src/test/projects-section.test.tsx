import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectsSection } from "@/components/ProjectsSection";

afterEach(cleanup);

describe("Vídeos de Metaverso", () => {
  it("apresenta os quatro vídeos e mantém descrição e link sincronizados pelas setas", () => {
    render(<ProjectsSection />);
    const meta = within(screen.getByRole("region", { name: "Metaverso" }));
    const projects = [
      ["Assistência à Montagem Industrial em MR", "https://youtu.be/ni_5Px-kF7g", "Navegação Passo a Passo"],
      ["Capacitação em Montagem Industrial em VR", "https://youtu.be/C2t_1E0kZ40", "Identificação do Colaborador"],
      ["Laboratórios de Química e Matemática em VR", "https://youtube.com/shorts/k4DJo4k3Ht0", "Teorema de Pitágoras"],
      ["Galerias Históricas em VR", "https://youtube.com/shorts/EEnePK46On0", "Interação com Artefatos 3D"],
    ] as const;
    for (const [title, url, highlight] of projects) {
      expect(meta.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(meta.getByRole("link", { name: "Abrir no YouTube" })).toHaveAttribute("href", url);
      expect(meta.getByText(highlight!)).toBeInTheDocument();
      fireEvent.click(meta.getByRole("button", { name: "Próximo projeto" }));
    }
    expect(meta.getByRole("heading", { name: projects[0]![0] })).toBeInTheDocument();
    fireEvent.click(meta.getByRole("button", { name: "Projeto anterior" }));
    expect(meta.getByRole("heading", { name: projects[3]![0] })).toBeInTheDocument();
  });

  it("carrega o player apenas ao clicar e o remove ao trocar de projeto", () => {
    const { container } = render(<ProjectsSection />);
    const meta = within(screen.getByRole("region", { name: "Metaverso" }));
    expect(container.querySelector("iframe")).toBeNull();
    expect(meta.getByLabelText("Tecnologias utilizadas")).toBeInTheDocument();
    fireEvent.click(meta.getByRole("button", { name: "Reproduzir vídeo: Assistência à Montagem Industrial em MR" }));
    expect(screen.getByTitle("Vídeo: Assistência à Montagem Industrial em MR")).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/ni_5Px-kF7g?autoplay=1&rel=0");
    expect(meta.queryByLabelText("Tecnologias utilizadas")).not.toBeInTheDocument();
    expect(meta.queryByRole("heading", { name: "Assistência à Montagem Industrial em MR" })).not.toBeInTheDocument();
    fireEvent.click(meta.getByRole("button", { name: "Próximo projeto" }));
    expect(container.querySelector("iframe")).toBeNull();
    fireEvent.click(meta.getByRole("button", { name: "Projeto anterior" }));
    expect(container.querySelector("iframe")).toBeNull();
    expect(meta.getByRole("button", { name: "Reproduzir vídeo: Assistência à Montagem Industrial em MR" })).toBeInTheDocument();
    expect(meta.getByLabelText("Tecnologias utilizadas")).toBeInTheDocument();
    const embedded = within(screen.getByRole("region", { name: "Sistemas embarcados" }));
    expect(embedded.getByRole("link", { name: "Abrir no YouTube" })).toHaveAttribute("href", "https://youtu.be/6qFe0MoFZaU");
  });
});

describe("Tópicos verticais de projetos", () => {
  it("navega somente entre Lab Loan e Ponto em desenvolvimento de software", () => {
    render(<ProjectsSection />);
    const software = within(screen.getByRole("region", { name: "Desenvolvimento de software" }));
    expect(software.getByText("01 / 02")).toBeInTheDocument();
    fireEvent.click(software.getByRole("button", { name: "Próximo projeto" }));
    expect(software.getByText("02 / 02")).toBeInTheDocument();
    expect(software.getByRole("img", { name: "Tela inicial do Ponto Eletrônico com reconhecimento facial, cadastro de servidor e histórico de ponto" })).toHaveAttribute("src", expect.stringContaining("ponto-eletronico.png"));
    fireEvent.click(software.getByRole("button", { name: "Próximo projeto" }));
    expect(software.getByText("01 / 02")).toBeInTheDocument();
    fireEvent.click(software.getByRole("button", { name: "Projeto anterior" }));
    expect(software.getByText("02 / 02")).toBeInTheDocument();
  });

  it("mostra somente dois projetos embarcados e a foto do segundo sem player", () => {
    render(<ProjectsSection />);
    const embedded = within(screen.getByRole("region", { name: "Sistemas embarcados" }));
    expect(embedded.getByText("01 / 02")).toBeInTheDocument();
    fireEvent.click(embedded.getByRole("button", { name: "Próximo projeto" }));
    expect(embedded.getByText("02 / 02")).toBeInTheDocument();
    expect(embedded.getByRole("img", { name: "Protótipo VitalKare com case impressa em 3D, display e conexões eletrônicas" })).toHaveAttribute("src", expect.stringContaining("/__l5e/assets-v1/"));
    expect(embedded.getByRole("heading", { name: "VitalKare — Monitoramento de Leitos Hospitalares" })).toBeInTheDocument();
    expect(embedded.getByText("Destaques do projeto (ponta a ponta)")).toBeInTheDocument();
    expect(embedded.queryByRole("link", { name: "Abrir no YouTube" })).not.toBeInTheDocument();
    fireEvent.click(embedded.getByRole("button", { name: "Próximo projeto" }));
    expect(embedded.getByText("01 / 02")).toBeInTheDocument();
    expect(embedded.getByRole("heading", { name: "Painel 5x5 para colorir — BitDogLab" })).toBeInTheDocument();
  });

  it("mantém a navegação de cada tópico independente", () => {
    render(<ProjectsSection />);
    const meta = within(screen.getByRole("region", { name: "Metaverso" }));
    const embedded = within(screen.getByRole("region", { name: "Sistemas embarcados" }));
    const software = within(screen.getByRole("region", { name: "Desenvolvimento de software" }));
    expect(screen.queryByRole("tablist", { name: "Categorias de projetos" })).not.toBeInTheDocument();
    fireEvent.click(meta.getByRole("button", { name: "Próximo projeto" }));
    fireEvent.click(software.getByRole("button", { name: "Próximo projeto" }));
    expect(meta.getByRole("heading", { name: "Capacitação em Montagem Industrial em VR" })).toBeInTheDocument();
    expect(software.getByRole("heading", { name: "Ponto — Controle de Ponto por Reconhecimento Facial" })).toBeInTheDocument();
    expect(embedded.getByRole("heading", { name: "Painel 5x5 para colorir — BitDogLab" })).toBeInTheDocument();
    expect(embedded.getByText("Geração de Cores com ADC e PWM")).toBeInTheDocument();
    fireEvent.click(embedded.getByRole("button", { name: "Reproduzir vídeo: Painel 5x5 para colorir — BitDogLab" }));
    expect(embedded.getByTitle("Vídeo: Painel 5x5 para colorir — BitDogLab")).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/6qFe0MoFZaU?autoplay=1&rel=0");
    expect(embedded.queryByLabelText("Tecnologias utilizadas")).not.toBeInTheDocument();
    fireEvent.click(embedded.getByRole("button", { name: "Próximo projeto" }));
    fireEvent.click(embedded.getByRole("button", { name: "Projeto anterior" }));
    expect(embedded.queryByTitle("Vídeo: Painel 5x5 para colorir — BitDogLab")).not.toBeInTheDocument();
    expect(embedded.getByLabelText("Tecnologias utilizadas")).toBeInTheDocument();
    expect(meta.getByRole("heading", { name: "Capacitação em Montagem Industrial em VR" })).toBeInTheDocument();
    expect(software.getByRole("heading", { name: "Ponto — Controle de Ponto por Reconhecimento Facial" })).toBeInTheDocument();
  });
});
