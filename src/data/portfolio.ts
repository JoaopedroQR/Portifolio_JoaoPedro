import vitalKarePhoto from "@/assets/vitalkare-v2.jpeg";
import labLoanPhoto from "@/assets/lab-loan.png";
import pontoPhoto from "@/assets/ponto-eletronico.png";

export type PortfolioCategory = "metaverso" | "sistemas-embarcados" | "mobile";

export interface CategoryTab {
  id: PortfolioCategory;
  label: string;
}

export interface ProjectItem {
  id: string;
  category: PortfolioCategory;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  video?: { id: string; url: string; portrait?: boolean };
  image?: { url: string; alt: string; width?: number; height?: number };
  highlights?: { title: string; items: string[] }[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const NAV_ITEMS = [
  { href: "#sobre-mim", label: "Sobre mim" },
  { href: "#projetos", label: "Projetos" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#contatos", label: "Contatos" },
] as const;

export const CATEGORIES: CategoryTab[] = [
  { id: "metaverso", label: "Metaverso" },
  { id: "sistemas-embarcados", label: "Sistemas embarcados" },
  { id: "mobile", label: "Desenvolvimento de software" },
];

export const ABOUT_BIO =
  'Graduando em Engenharia de Computação no IFCE, movido por desafios, inovação tecnológica e com forte "atitude de dono". Experiência prática em desenvolvimento backend (APIs RESTful, FastAPI, PostgreSQL), automação de processos e versionamento de código (Git). Possuo vivência em ambientes colaborativos e metodologias ágeis, com noções sólidas de UI/UX e desenvolvimento frontend. Tenho grande interesse em me aprofundar em Vue.js, Cypress e arquitetura de software, buscando sempre aplicar boas práticas (Clean Code) para resolver problemas reais e entregar valor contínuo aos clientes.';

export const PROJECTS_BY_CATEGORY: Record<PortfolioCategory, ProjectItem[]> = {
  metaverso: [
    {
      id: "meta-1",
      category: "metaverso",
      title: "Assistência à Montagem Industrial em MR",
      subtitle: "Projeto 01 — Metaverso",
      description:
        "Aplicação de Realidade Mista (MR) desenvolvida na Unity para o Meta Quest 3 utilizando os Meta XR Building Blocks, com o objetivo de auxiliar operadores na montagem física de componentes industriais por meio de instruções visuais passo a passo integradas ao mundo real.",
      video: { id: "ni_5Px-kF7g", url: "https://youtu.be/ni_5Px-kF7g" },
      highlights: [{ title: "Principais funcionalidades e destaques técnicos", items: ["Integração Mundo Real e Virtual (Passthrough)", "Referência 3D na Bancada", "Navegação Passo a Passo"] }],
      stack: ["Unity 3D", "C#", "Meta XR SDK", "Meta XR Building Blocks", "Passthrough", "Meta Quest 3", "Realidade Mista (MR)"],
    },
    {
      id: "meta-2",
      category: "metaverso",
      title: "Capacitação em Montagem Industrial em VR",
      subtitle: "Projeto 02 — Metaverso",
      description:
        "Aplicação corporativa de Realidade Virtual desenvolvida na Unity para o Meta Quest 3, com o objetivo de simular o ambiente e os processos de uma estação de montagem real de fábricas, permitindo a capacitação prática e segura de colaboradores.",
      video: { id: "C2t_1E0kZ40", url: "https://youtu.be/C2t_1E0kZ40" },
      highlights: [{ title: "Principais funcionalidades e destaques técnicos", items: ["Identificação do Colaborador", "Tutorial Interativo de Hand Tracking", "Montagem Guiada e Referência 3D"] }],
      stack: ["Unity 3D", "C#", "Meta XR SDK", "Hand Tracking", "Meta Quest 3", "Realidade Virtual (VR)"],
    },
    {
      id: "meta-3",
      category: "metaverso",
      title: "Laboratórios de Química e Matemática em VR",
      subtitle: "Projeto 03 — Metaverso",
      description:
        "Aplicação educacional em Realidade Virtual desenvolvida na Unity para o Meta Quest 3, composta por dois laboratórios interativos projetados para tornar o ensino de ciências exatas mais imersivo, visual e seguro.",
      video: { id: "k4DJo4k3Ht0", url: "https://youtube.com/shorts/k4DJo4k3Ht0", portrait: true },
      highlights: [
        { title: "Laboratório Virtual de Química (Prática sem Riscos)", items: ["Fluxo Guiado", "Teste de Chama", "Reação do Sódio Metálico em Água"] },
        { title: "Laboratório Virtual de Matemática (Geometria 3D Interativa)", items: ["Planificação", "Princípio de Cavalieri", "Relação de Euler", "Teorema de Pitágoras"] },
      ],
      stack: ["Unity 3D", "C#", "Meta XR SDK", "Meta Quest 3", "Realidade Virtual (VR)"],
    },
    {
      id: "meta-4",
      category: "metaverso",
      title: "Galerias Históricas em VR",
      subtitle: "Projeto 04 — Metaverso",
      description:
        "Aplicação de Realidade Virtual desenvolvida na Unity para o Meta Quest 3, composta por dois ambientes expositivos interativos voltados à educação e preservação histórica: uma galeria dedicada às Grandes Guerras (com foco na Segunda Guerra Mundial) e outra à Roma Antiga.",
      video: { id: "EEnePK46On0", url: "https://youtube.com/shorts/EEnePK46On0", portrait: true },
      highlights: [{ title: "Principais funcionalidades e destaques técnicos", items: ["Interação com Artefatos 3D", "Acessibilidade Integrada: sistema de audiodescrição ativado automaticamente ao segurar os artefatos, tornando a experiência mais inclusiva e informativa.", "Cards de Informação por Proximidade", "Ambientação e Foco"] }],
      stack: ["Unity 3D", "C#", "Meta XR SDK", "Meta Quest 3", "Realidade Virtual (VR)"],
    },
  ],
  "sistemas-embarcados": [
    {
      id: "emb-1",
      category: "sistemas-embarcados",
      title: "Painel 5x5 para colorir — BitDogLab",
      subtitle: "Projeto 01 — Sistemas embarcados",
      description:
        "Projeto final desenvolvido em linguagem C para a plataforma BitDogLab (Raspberry Pi Pico 2) no programa EmbarcaTech, integrando periféricos físicos, leitura analógica, modulação por largura de pulso (PWM), interrupções e conectividade Wi-Fi em uma aplicação web interativa.",
      video: { id: "6qFe0MoFZaU", url: "https://youtu.be/6qFe0MoFZaU" },
      highlights: [{
        title: "Principais funcionalidades e destaques técnicos",
        items: [
          "Geração de Cores com ADC e PWM",
          'Servidor HTTP e Interface Web (HTML): Conexão Wi-Fi utilizando a biblioteca cyw43_arch e implementação de um servidor HTTP local na porta 80 (via lwIP) que serve a página "Painel 5x5 para colorir", exibindo a grade interativa e o preview da cor RGB atual diretamente no navegador.',
          "Controle por Interrupções (GPIO)",
          "Monitoramento Serial: Exibição do status de conexão Wi-Fi",
        ],
      }],
      stack: ["C", "Raspberry Pi Pico 2 (BitDogLab)", "Pico SDK", "lwIP (cyw43_arch)", "HTTP/HTML", "ADC", "PWM", "Interrupções GPIO"],
    },
    {
      id: "emb-2",
      category: "sistemas-embarcados",
      title: "VitalKare — Monitoramento de Leitos Hospitalares",
      subtitle: "Projeto 02 — Sistemas embarcados",
      description:
        "Sistema IoT completo desenvolvido durante a Residência EmbarcaTech para monitoramento de leitos hospitalares em tempo real — indo desde a concepção física até a aplicação web em produção.",
      image: { url: vitalKarePhoto, alt: "Protótipo VitalKare com case impressa em 3D, display e conexões eletrônicas", width: 824, height: 1098 },
      highlights: [{
        title: "Destaques do projeto (ponta a ponta)",
        items: [
          "Hardware e Prototipagem Física: Projeto e validação do circuito em protoboard, modelagem 3D de uma case sob medida no Autodesk Inventor e impressão 3D na Bambu Lab.",
          "Firmware Embarcado (ESP32-S3 / FreeRTOS): Desenvolvido em C17 com ESP-IDF 5.x, integrando sensores ambientais (HDC1080, MPU6050, LDR), áudio PDM, câmera OV5640, display OLED, botões com debounce, comunicação MQTT/TLS e cache offline em cartão SD.",
          "Backend e Dashboard em Tempo Real: API assíncrona em FastAPI com autenticação JWT, mensageria via Mosquitto, banco PostgreSQL/TimescaleDB, Redis, MinIO (Docker) e interface web em React 18 + TypeScript + WebSocket, além de arquitetura preparada para transcrição de áudio com Faster-Whisper.",
        ],
      }],
      stack: ["C17", "ESP-IDF", "FreeRTOS", "ESP32-S3", "Autodesk Inventor", "Impressão 3D (Bambu Lab)", "Python", "FastAPI", "React 18", "TypeScript", "MQTT", "PostgreSQL/TimescaleDB", "Docker"],
    },
  ],
  mobile: [
    {
      id: "mob-1",
      category: "mobile",
      title: "Lab Loan — Empréstimo de Equipamentos de Laboratório",
      subtitle: "Projeto 01 — Desenvolvimento de software",
      description:
        "Sistema de empréstimo de equipamentos de laboratório desenvolvido na cadeira de Engenharia de software. A ideia é centralizar o cadastro de alunos e equipamentos e facilitar o registro dos empréstimos e das devoluções, ajudando a acompanhar quem está com cada item e quando ele deve ser devolvido.",
      image: { url: labLoanPhoto, alt: "Painel do Lab Loan com resumo de equipamentos, empréstimos recentes e ações de empréstimo e devolução", width: 1917, height: 865 },
      highlights: [{
        title: "Tecnologias e estrutura do aplicativo",
        items: [
          "Front-end: React e TypeScript, com Vite para desenvolvimento e build.",
          "Interface: Tailwind CSS e componentes Radix UI.",
          "Navegação: Wouter.",
          "Back-end: Node.js, TypeScript e Express, que disponibiliza as rotas da API.",
          "Banco de dados: PostgreSQL, acessado pelo pacote pg.",
        ],
      }],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Radix UI", "Wouter", "Node.js", "Express", "PostgreSQL", "pg"],
    },
    {
      id: "mob-2",
      category: "mobile",
      title: "Ponto — Controle de Ponto por Reconhecimento Facial",
      subtitle: "Projeto 02 — Desenvolvimento de software",
      description:
        "O Ponto é um sistema de controle de ponto eletrônico por reconhecimento facial. Em vez de crachá, senha ou digital, o servidor se identifica olhando para a webcam, e o sistema registra a batida.",
      image: { url: pontoPhoto, alt: "Tela inicial do Ponto Eletrônico com reconhecimento facial, cadastro de servidor e histórico de ponto", width: 1915, height: 863 },
      highlights: [
        {
          title: "Tecnologias — Back-end",
          items: [
            "API: FastAPI (fastapi[standard]), com python-multipart para upload.",
            "Banco de dados: SQLite, acessado pelo SQLAlchemy 2.",
            "Validação e configuração: Pydantic e pydantic-settings (variáveis de ambiente via .env).",
            "Reconhecimento facial: face_recognition sobre o dlib, com os modelos do face_recognition_models.",
          ],
        },
        {
          title: "Tecnologias — Front-end",
          items: [
            "Linguagem: TypeScript.",
            "Interface: React 19, com TanStack Start e TanStack Router (rotas e SSR) e TanStack Query.",
          ],
        },
      ],
      stack: ["FastAPI", "python-multipart", "SQLite", "SQLAlchemy 2", "Pydantic", "pydantic-settings", "face_recognition", "dlib", "face_recognition_models", "TypeScript", "React 19", "TanStack Start", "TanStack Router", "TanStack Query"],
    },
  ],
};

export const SKILLS_BY_CATEGORY: Record<PortfolioCategory, SkillGroup[]> = {
  metaverso: [
    { title: "3D & Real-Time", items: ["Unity", "Blender", "WebGL", "Three.js"] },
    { title: "Integração & Rede", items: ["WebSockets", "APIs RESTful", "FastAPI"] },
    { title: "Design & Experiência", items: ["UI/UX", "Prototipação Figma", "Clean Code"] },
  ],
  "sistemas-embarcados": [
    { title: "Hardware & Firmware", items: ["ESP32", "Arduino", "C / C++", "Sensores & RFID"] },
    { title: "Backend & Dados", items: ["Python", "FastAPI", "PostgreSQL", "MQTT"] },
    { title: "Engenharia", items: ["Automação de processos", "Git", "Arquitetura de software"] },
  ],
  mobile: [
    { title: "Frontend & Mobile", items: ["UI/UX", "HTML / CSS", "Vue.js", "Interfaces responsivas"] },
    { title: "Qualidade & Testes", items: ["Cypress", "Clean Code", "Metodologias Ágeis"] },
    { title: "Integração", items: ["APIs RESTful", "FastAPI", "PostgreSQL", "Git"] },
  ],
};

export const CONTACTS = [
  {
    id: "github",
    label: "JoaopedroQR",
    href: "https://github.com/JoaopedroQR",
  },
  {
    id: "instagram",
    label: "Joaopedro_qr",
    href: "https://instagram.com/Joaopedro_qr",
  },
  {
    id: "linkedin",
    label: "João Pedro Queiroz Rodrigues",
    href: "https://www.linkedin.com/in/joão-pedro-queiroz-rodrigues-3838bb2b3",
  },
] as const;