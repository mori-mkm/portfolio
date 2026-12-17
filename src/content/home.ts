import type { Locale } from "@/lib/i18n";

/**
 * Home copy, EN + PT (Samurai & Órbita, ADR-022).
 *
 * Career facts (companies, roles, periods, metrics) come from the Master
 * Resume and were corrected on 2026-11-18 — see PROJECT_CONTENT.md §95.1.
 * Company/role/period stay identical across locales. Growth results say
 * "contributed to" (team work, not sole causality).
 *
 * Project copy and evidence live in `src/content/projects.ts`; every number
 * there is sourced in `docs/PROJECT_EVIDENCE.md`.
 */

export type ContactFieldContent = { label: string; placeholder: string };

export type ContactContent = {
  fields: {
    name: ContactFieldContent;
    email: ContactFieldContent;
    phone: ContactFieldContent;
    message: ContactFieldContent;
  };
  submitLabel: string;
  submittingLabel: string;
  success: { heading: string; body: string };
  error: { heading: string; body: string };
  privacyCopy: string;
};

type Link = { label: string; href: string };

type HomeContent = {
  meta: { title: string; description: string };
  nav: { projects: string; about: string; skip: string; main: string; footer: string; top: string };
  externalLinks: { githubHref: string; linkedinHref: string };
  hero: { line1: string; line2: string; lead: string; cta: string; portraitAlt: string };
  projectsTitle: string;
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    experienceTitle: string;
    impactTitle: string;
    otherWorkTitle: string;
    methodsTitle: string;
  };
  experience: { period: string; company: string; role: string; description: string }[];
  impact: { value: string; description: string }[];
  otherWork: { title: string; context: string; description: string; evidence?: string; links: Link[] }[];
  methods: { title: string; items: string[] }[];
  contactSection: { title: string; lead: string; linkedin: string; formToggle: string };
  contact: ContactContent;
};

const githubHref = "https://github.com/mori-mkm";
const linkedinHref = "https://www.linkedin.com/in/matheus-mori";

const LINKS = {
  steel: "https://github.com/mori-mkm/steel-indicator",
  attrition: "https://github.com/mori-mkm/HR-Predict",
  cnn: "https://www.linkedin.com/posts/matheus-mori_estatistica-cienciadedados-ugcPost-6892806172886593537-B6Ij/",
  thesis: "https://github.com/mori-mkm/UFSCar/tree/main/undergraduate-thesis",
  farmGithub: "https://github.com/mori-mkm/FarmAI.Hackaton",
  farmAward:
    "https://www.linkedin.com/posts/matheus-mori_santanderbrasil-shawee-hackaton-share-6697587025119326208-jvkq/",
  retail: "https://github.com/mori-mkm/retail-sales-forecasting",
};

export const homeContent: Record<Locale, HomeContent> = {
  en: {
    meta: {
      title: "Matheus Mori — AI & data engineering",
      description:
        "Matheus Mori is a statistician who builds AI systems and data products, and measures whether they work. Case studies with evaluation results.",
    },
    nav: {
      projects: "Projects",
      about: "About",
      skip: "Skip to content",
      main: "Main",
      footer: "Footer",
      top: "Top",
    },
    externalLinks: { githubHref, linkedinHref },
    hero: {
      line1: "AI & data",
      line2: "engineering.",
      lead: "I’m a statistician who turns complex problems into simple solutions.",
      cta: "View projects",
      portraitAlt: "Ink portrait of a samurai studying Órbita, a small orbiting symbol, above his open palm.",
    },
    projectsTitle: "Projects",
    about: {
      title: "About me",
      lead: "I studied statistics at UFSCar. Today I build AI systems, and I treat “how do we know it works?” as part of the build.",
      paragraphs: [
        "My path runs from statistics to experimentation, analytics and machine learning. At Rocketseat and Contmatic I worked on growth: customer analytics, predictive models and acquisition experiments. At BIP Consulting and Banco BV I built people-analytics reporting and the analysis behind management decisions.",
        "AI engineering is the next step on the same line. I define what a correct answer looks like, build the simplest system that can produce it, and measure it against a baseline before I trust it.",
      ],
      experienceTitle: "Experience",
      impactTitle: "Professional results",
      otherWorkTitle: "Other projects and research",
      methodsTitle: "Methods and tools",
    },
    experience: [
      {
        period: "2025 — 2026",
        company: "Banco BV",
        role: "People Analytics Analyst Pleno · Data Analytics",
        description:
          "Built and maintained analytics products covering a workforce of 4,000+ employees. My office-capacity and attendance analyses helped inform the review of the bank’s on-site work policy.",
      },
      {
        period: "2024 — 2025",
        company: "BIP Consulting",
        role: "People Analytics Analyst Pleno · Data Analytics",
        description:
          "Promoted directly from intern to mid-level analyst in about four months. Took over the international reporting workflows and automated them, cutting the monthly cycle from seven days to one.",
      },
      {
        period: "2022 — 2023",
        company: "Contmatic Phoenix",
        role: "Data Science Junior · Growth & Marketing Analytics",
        description:
          "Led experimentation, customer segmentation and acquisition analytics. The growth initiatives I worked on contributed to 11% more leads and a 13% lower cost per lead.",
      },
      {
        period: "2021 — 2022",
        company: "Rocketseat",
        role: "Data Science Junior · Growth & Customer Analytics",
        description:
          "Applied predictive modeling, customer analytics and experiments to growth initiatives that contributed to 15% more purchases and a 20% lower customer acquisition cost.",
      },
    ],
    impact: [
      { value: "+11%", description: "lead volume — growth and acquisition initiatives at Contmatic Phoenix." },
      { value: "−20%", description: "customer acquisition cost — growth initiatives at Rocketseat." },
      { value: "7 days → 1", description: "monthly international reporting cycle, after automation at BIP Consulting." },
      { value: "4,000+", description: "employees covered by the analytics products I built at Banco BV." },
    ],
    otherWork: [
      {
        title: "Steel Indicator",
        context: "Data engineering · economic indicator",
        description:
          "An auditable economic indicator built from fragmented public data and shifting policy parameters, with immutable data vintages, source provenance and a versioned index methodology.",
        links: [{ label: "GitHub", href: LINKS.steel }],
      },
      {
        title: "Employee Attrition Prediction",
        context: "Machine learning · people analytics",
        description:
          "An interpretable classifier to flag employees at higher risk of leaving, with SMOTE for class imbalance, a tuned decision threshold and 5-fold cross-validation.",
        evidence: "74% recall on the attrition class.",
        links: [{ label: "GitHub", href: LINKS.attrition }],
      },
      {
        title: "Developer Market Research",
        context: "Rocketseat · applied research",
        description:
          "Worked on Rocketseat’s research into gender representation in tech; the finding of roughly 20% representation was covered by CNN Brasil.",
        links: [{ label: "LinkedIn post", href: LINKS.cnn }],
      },
      {
        title: "Wavelet Multivariate Time Series Analysis",
        context: "UFSCar · undergraduate thesis",
        description:
          "Statistics thesis on how the relationships between financial markets change across time and frequency, using wavelet methods.",
        links: [{ label: "Read the research", href: LINKS.thesis }],
      },
      {
        title: "FarmIA — Santander Data Challenge",
        context: "1st place among 100+ teams · 2020",
        description:
          "Five-person team project using statistical modeling and agrometeorological data to support agricultural planning.",
        links: [
          { label: "GitHub", href: LINKS.farmGithub },
          { label: "Award post", href: LINKS.farmAward },
        ],
      },
      {
        title: "Retail Sales Forecasting",
        context: "Digital House · final data science project",
        description:
          "Monthly store-level sales forecasting with SARIMAX and chronological validation, plus a Flask prototype.",
        links: [{ label: "GitHub", href: LINKS.retail }],
      },
    ],
    methods: [
      {
        title: "Applied AI",
        items: ["LLM applications", "Agent orchestration", "LangGraph", "AI evaluation", "AI observability", "AI automation"],
      },
      {
        title: "Statistics and machine learning",
        items: ["Regression", "Classification", "Gradient boosting", "Forecasting", "Survival analysis", "Experimentation", "Model evaluation"],
      },
      {
        title: "Data",
        items: ["Python", "SQL", "pandas", "Power BI", "Data modeling", "Data pipelines", "Data quality"],
      },
      {
        title: "Engineering",
        items: ["Git & GitHub", "Docker", "Testing", "APIs", "FastAPI", "Streamlit", "Automation"],
      },
    ],
    contactSection: {
      title: "Get in touch",
      lead: "Working on a data or AI problem? I’m glad to talk it through.",
      linkedin: "Message me on LinkedIn",
      formToggle: "Or send a message here",
    },
    contact: {
      fields: {
        name: { label: "NAME *", placeholder: "Jane Doe" },
        email: { label: "EMAIL *", placeholder: "jane@example.com" },
        phone: { label: "PHONE *", placeholder: "+1 555 123 4567" },
        message: { label: "MESSAGE — OPTIONAL", placeholder: "What are you working on?" },
      },
      submitLabel: "Send message",
      submittingLabel: "Sending...",
      success: { heading: "MESSAGE SENT", body: "Thanks — I’ll get back to you soon." },
      error: { heading: "I couldn’t send your message right now.", body: "Please try again in a moment." },
      privacyCopy: "I’ll only use these details to reply to you.",
    },
  },

  pt: {
    meta: {
      title: "Matheus Mori — Engenharia de IA e dados",
      description:
        "Matheus Mori é estatístico e constrói sistemas de IA e produtos de dados — e mede se eles funcionam. Estudos de caso com resultados de avaliação.",
    },
    nav: {
      projects: "Projetos",
      about: "Sobre",
      skip: "Ir ao conteúdo",
      main: "Principal",
      footer: "Rodapé",
      top: "Topo",
    },
    externalLinks: { githubHref, linkedinHref },
    hero: {
      line1: "Engenharia de",
      line2: "IA e dados.",
      lead: "Sou estatístico e transformo problemas complexos em soluções simples.",
      cta: "Ver projetos",
      portraitAlt: "Retrato em nanquim de um samurai observando Órbita, um pequeno símbolo em órbita, sobre a palma da mão.",
    },
    projectsTitle: "Projetos",
    about: {
      title: "Sobre mim",
      lead: "Estudei Estatística na UFSCar. Hoje construo sistemas de IA e trato “como sabemos que funciona?” como parte da construção.",
      paragraphs: [
        "Meu caminho vai da estatística à experimentação, ao analytics e ao machine learning. Na Rocketseat e na Contmatic, trabalhei com growth: análise de clientes, modelos preditivos e experimentos de aquisição. Na BIP Consulting e no Banco BV, construí relatórios de people analytics e as análises por trás de decisões de gestão.",
        "Engenharia de IA é o passo seguinte da mesma linha. Defino o que é uma resposta correta, construo o sistema mais simples capaz de produzi-la e meço o resultado contra uma referência antes de confiar nele.",
      ],
      experienceTitle: "Experiência",
      impactTitle: "Resultados profissionais",
      otherWorkTitle: "Outros projetos e pesquisa",
      methodsTitle: "Métodos e ferramentas",
    },
    experience: [
      {
        period: "2025 — 2026",
        company: "Banco BV",
        role: "People Analytics Analyst Pleno · Data Analytics",
        description:
          "Construí e mantive produtos analíticos que cobrem mais de 4.000 colaboradores. Minhas análises de capacidade do prédio e de presença ajudaram a embasar a revisão da política de trabalho presencial do banco.",
      },
      {
        period: "2024 — 2025",
        company: "BIP Consulting",
        role: "People Analytics Analyst Pleno · Data Analytics",
        description:
          "Promovido diretamente de estagiário a analista pleno em cerca de quatro meses. Assumi os fluxos de reporting internacional e os automatizei, reduzindo o ciclo mensal de sete dias para um.",
      },
      {
        period: "2022 — 2023",
        company: "Contmatic Phoenix",
        role: "Data Science Junior · Growth & Marketing Analytics",
        description:
          "Liderei experimentação, segmentação de clientes e análise de aquisição. As iniciativas de growth em que trabalhei contribuíram para 11% mais leads e um custo por lead 13% menor.",
      },
      {
        period: "2021 — 2022",
        company: "Rocketseat",
        role: "Data Science Junior · Growth & Customer Analytics",
        description:
          "Apliquei modelagem preditiva, análise de clientes e experimentos a iniciativas de growth que contribuíram para 15% mais compras e um custo de aquisição de clientes 20% menor.",
      },
    ],
    impact: [
      { value: "+11%", description: "no volume de leads — iniciativas de growth e aquisição na Contmatic Phoenix." },
      { value: "−20%", description: "no custo de aquisição de clientes — iniciativas de growth na Rocketseat." },
      { value: "7 dias → 1", description: "no ciclo mensal de reporting internacional, após a automação na BIP Consulting." },
      { value: "4.000+", description: "colaboradores cobertos pelos produtos analíticos que construí no Banco BV." },
    ],
    otherWork: [
      {
        title: "Steel Indicator",
        context: "Engenharia de dados · indicador econômico",
        description:
          "Um indicador econômico auditável construído a partir de dados públicos fragmentados e parâmetros de política que mudam, com versões imutáveis dos dados, rastreabilidade das fontes e metodologia de índice versionada.",
        links: [{ label: "GitHub", href: LINKS.steel }],
      },
      {
        title: "Employee Attrition Prediction",
        context: "Machine learning · people analytics",
        description:
          "Um classificador interpretável para sinalizar colaboradores com maior risco de desligamento, com SMOTE para o desbalanceamento, limiar de decisão ajustado e validação cruzada 5-fold.",
        evidence: "74% de recall na classe de desligamento.",
        links: [{ label: "GitHub", href: LINKS.attrition }],
      },
      {
        title: "Pesquisa sobre o mercado de tecnologia",
        context: "Rocketseat · pesquisa aplicada",
        description:
          "Participei da pesquisa da Rocketseat sobre representatividade de gênero na tecnologia; o resultado, de cerca de 20% de representação, foi destaque em reportagem da CNN Brasil.",
        links: [{ label: "Publicação no LinkedIn", href: LINKS.cnn }],
      },
      {
        title: "Wavelet Multivariate Time Series Analysis",
        context: "UFSCar · trabalho de conclusão de curso",
        description:
          "TCC em Estatística sobre como as relações entre mercados financeiros mudam ao longo do tempo e em diferentes frequências, com métodos wavelet.",
        links: [{ label: "Ler a pesquisa", href: LINKS.thesis }],
      },
      {
        title: "FarmIA — Santander Data Challenge",
        context: "1º lugar entre 100+ equipes · 2020",
        description:
          "Projeto de uma equipe de cinco pessoas que usou modelagem estatística e dados agrometeorológicos para apoiar o planejamento agrícola.",
        links: [
          { label: "GitHub", href: LINKS.farmGithub },
          { label: "Publicação da premiação", href: LINKS.farmAward },
        ],
      },
      {
        title: "Retail Sales Forecasting",
        context: "Digital House · projeto final de ciência de dados",
        description:
          "Previsão de vendas mensais por loja com SARIMAX e validação cronológica, além de um protótipo em Flask.",
        links: [{ label: "GitHub", href: LINKS.retail }],
      },
    ],
    methods: [
      {
        title: "IA aplicada",
        items: ["Aplicações com LLMs", "Orquestração de agentes", "LangGraph", "Avaliação de IA", "Observabilidade de IA", "Automação com IA"],
      },
      {
        title: "Estatística e machine learning",
        items: ["Regressão", "Classificação", "Gradient boosting", "Previsão de séries", "Análise de sobrevivência", "Experimentação", "Avaliação de modelos"],
      },
      {
        title: "Dados",
        items: ["Python", "SQL", "pandas", "Power BI", "Modelagem de dados", "Pipelines de dados", "Qualidade de dados"],
      },
      {
        title: "Engenharia",
        items: ["Git & GitHub", "Docker", "Testes", "APIs", "FastAPI", "Streamlit", "Automação"],
      },
    ],
    contactSection: {
      title: "Vamos conversar?",
      lead: "Tem um problema de dados ou IA em mãos? Será um prazer conversar sobre ele.",
      linkedin: "Fale comigo no LinkedIn",
      formToggle: "Ou envie uma mensagem por aqui",
    },
    contact: {
      fields: {
        name: { label: "NOME *", placeholder: "Seu nome" },
        email: { label: "EMAIL *", placeholder: "voce@exemplo.com" },
        phone: { label: "TELEFONE *", placeholder: "+55 11 91234-5678" },
        message: { label: "MENSAGEM — OPCIONAL", placeholder: "Em que você está trabalhando?" },
      },
      submitLabel: "Enviar mensagem",
      submittingLabel: "Enviando...",
      success: { heading: "MENSAGEM ENVIADA", body: "Obrigado pelo contato — respondo em breve." },
      error: { heading: "Não foi possível enviar sua mensagem agora.", body: "Tente novamente em instantes." },
      privacyCopy: "Uso estes dados apenas para responder ao seu contato.",
    },
  },
};
