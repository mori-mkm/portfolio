import type { Locale } from "@/lib/i18n";

/**
 * Case studies (ADR-022). Every number here is sourced, with its context,
 * in docs/PROJECT_EVIDENCE.md — update both together. Order = Home order.
 * Claim boundaries: PROJECT_CONTENT.md §93 (DataLab), §94 (Empório),
 * §95.2 (AI Closer: private, no metrics), README limits (Procurement).
 */

/** One bar per row; `share` is the bar length on a 0–1 scale of `max` in the caption. */
export type Bar = { label: string; share: number; display: string; highlight?: boolean };

export type Result = {
  value: string;
  label: string;
  /** What the number means and how much weight it can carry. */
  note: string;
  /** Evidence type shown next to the number (observed, internal benchmark, synthetic…). */
  kind: string;
  bars?: Bar[];
};

export type Table = { caption: string; head: string[]; rows: string[][]; note?: string };

export type CaseStudy = {
  slug: string;
  title: string;
  /** Home row: the business question. */
  question: string;
  summary: string;
  status: string;
  githubHref?: string;
  demoHref?: string;
  problem: string[];
  /** Optional: only when there is a result worth publishing (ADR-023). */
  results?: Result[];
  how: { steps: string[]; text: string[]; image?: { src: string; width: number; height: number; alt: string } };
  evaluation: string[];
  table?: Table;
  stack: string;
};

const GH = "https://github.com/mori-mkm/";

const EMPORIO_IMG = {
  src: "/projects/emporio-ai-assistant/03-price-installments.png",
  width: 976,
  height: 1022,
};

export const caseLabels: Record<Locale, Record<string, string>> = {
  en: {
    all: "All projects",
    problem: "The problem",
    results: "Results",
    how: "How it works",
    evaluation: "How I evaluated it",
    stack: "Stack",
    next: "Next project",
    github: "Code on GitHub",
    demo: "Open the live demo",
    view: "Read the case study",
    expand: "Expand image",
    close: "Close",
  },
  pt: {
    all: "Todos os projetos",
    problem: "O problema",
    results: "Resultados",
    how: "Como funciona",
    evaluation: "Como avaliei",
    stack: "Tecnologias",
    next: "Próximo projeto",
    github: "Código no GitHub",
    demo: "Abrir a demonstração",
    view: "Ler o estudo de caso",
    expand: "Ampliar imagem",
    close: "Fechar",
  },
};

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "datalab-os",
      title: "DataLab OS",
      question: "How do you check that an AI agent calculated the right metric?",
      summary:
        "A local-first analytics workspace where people and AI agents ask business questions, and every answer is recalculated by an independent reviewer before it is approved.",
      status: "Proof of concept · v0.7 · synthetic data · public repository",
      githubHref: GH + "datalab-os",
      problem: [
        "An AI agent can write SQL that runs and returns a plausible number that is still wrong: cancelled orders counted as sales, a join that duplicates rows, a month that ends one day late. In analytics, a confident wrong number does more damage than no answer.",
        "I wanted to find out how far agents can go in running analyses while every figure stays checkable — by analysts who use the workspace and by AI clients that connect to it.",
      ],
      how: {
        steps: [
          "A question arrives from the workspace or from an AI agent over MCP",
          "The gateway checks identity and policy before any tool runs",
          "The question becomes a validated intent: metric, period, filters",
          "SQL is built from restricted templates and runs read-only",
          "An independent reviewer recalculates and approves or rejects",
          "The run, its artifacts and events are stored for replay",
        ],
        text: [
          "The same analytical services back the visual workspace and the MCP server, so a human and an agent asking the same question go through the same checks. A separate multi-agent data-science workflow (profiling, analysis, baseline model, review) runs on LangGraph and is visible step by step in the operations console.",
        ],
      },
      evaluation: [
        "The oracle recomputes expected values from the generator’s raw rows, pins key aggregates and a hash of the data, and runs controlled mutations (cancel an order, move a date across a month boundary) to check that every figure moves as it should.",
        "The independent reviewer is tested against deliberately broken answers — a wrong denominator, a join that duplicates rows, a period shifted by one day, an ignored filter, an unauthorized region, causal wording. Each one must be rejected by the check written to catch it. That covers known error types, not every possible mistake.",
        "Browser tests compare each value shown on screen with the API result, and the MCP server was exercised with Claude Code and Codex CLI as real clients to confirm the integration behaves as specified.",
        "What this shows: on synthetic data, the system does what its specification says. It does not yet measure how often answers are right for open-ended questions from real users; that evaluation has not been done.",
      ],
      stack: "Python · LangGraph · FastAPI · Pydantic · PostgreSQL · DuckDB · Unity Catalog OSS · Delta Lake · MCP · Next.js · React Flow · Docker",
    },
    {
      slug: "emporio",
      title: "Empório AI Assistant",
      question: "How can a store assistant quote prices and payment terms without making anything up?",
      summary:
        "A customer-support assistant for a fictional music store, built as a technical case: one bounded agent, four read-only tools, money calculated in code, and an evaluation harness that chose the final design.",
      status: "Technical case · fictional store · not deployed · public repository",
      githubHref: GH + "emporio-ai-assistant",
      problem: [
        "Store support answers the same questions every day: price, installments, exchanges, delivery times. An assistant that guesses an installment value or invents an exchange rule makes a commitment the store never made.",
        "The brief: answer only from the catalog and the store manual, in the store’s tone — and know when not to answer.",
      ],
      results: [
        {
          value: "28/30 vs 24/30",
          label: "full manual vs BM25 retrieval",
          kind: "Internal benchmark · development set",
          note: "Controlled comparison with caching off, one run each, 30 hand-reviewed scenarios. BM25 also produced one critical failure. On a small, static manual, retrieval lost information the answers needed.",
          bars: [
            { label: "Full manual", share: 28 / 30, display: "28/30", highlight: true },
            { label: "Embeddings, top 4", share: 25 / 30, display: "25/30" },
            { label: "BM25, top 4", share: 24 / 30, display: "24/30" },
          ],
        },
        {
          value: "9/10",
          label: "reserved cases, 0 critical failures",
          kind: "Held-out validation · run once",
          note: "10 cases (21 customer turns) run once after the configuration was frozen. The one failure handled a damaged delivery correctly but left out the manual’s transport-insurance statement. Small suite: supporting evidence, not proof.",
        },
        {
          value: "−71%",
          label: "cost per evaluation run with prompt caching",
          kind: "Observed · internal runs",
          note: "US$0.107 → US$0.031 for the same 30 scenarios, with no observed change in quality. Caching only saves money when calls arrive within five minutes of each other.",
          bars: [
            { label: "No cache", share: 0.1074 / 0.1074, display: "US$0.107" },
            { label: "5-minute cache", share: 0.0311 / 0.1074, display: "US$0.031", highlight: true },
          ],
        },
      ],
      how: {
        steps: [
          "The customer writes in the chat",
          "One agent loop, at most four model calls per turn",
          "Read-only tools search the catalog and quote prices",
          "Prices and installments are calculated in code",
          "The answer cites the manual sections it used",
        ],
        text: [
          "The browser talks to a FastAPI backend that keeps short-lived sessions and runs a single model/tool loop, with no agent framework. Tools read a local snapshot of the catalog; there is no tool that writes, sends or accesses customer data.",
        ],
        image: {
          ...EMPORIO_IMG,
          alt: "Empório AI Assistant chat, in Portuguese, answering the price of a Takamine GD20 acoustic guitar and the value of each installment in a 12-installment plan.",
        },
      },
      evaluation: [
        "30 development scenarios were reviewed by hand against a rubric that separates ordinary misses from critical failures. The configuration was then frozen — commit, configuration, data and rubric hashes in a manifest — and run once on 10 reserved cases with a separate budget. Nothing was tuned afterwards.",
        "How to read this: the reserved cases were written by the AI coding assistant after the configuration was chosen and graded by the same reviewer, so they are neither blind nor independent. 9/10 on a small suite supports the design choice; it is not a production SLA.",
      ],
      table: {
        caption: "Development runs, 30 scenarios each (revision 2)",
        head: ["Configuration", "Passed", "Critical", "Cost", "Time"],
        rows: [
          ["Embeddings, top 4, no cache", "25/30", "0", "US$0.061", "213 s"],
          ["BM25, top 4, no cache", "24/30", "1", "US$0.059", "206 s"],
          ["Full manual, no cache", "28/30", "0", "US$0.107", "204 s"],
          ["Final: full manual, 5-min cache", "27/30", "0", "US$0.030", "194 s"],
          ["Final, repeat run", "28/30", "0", "US$0.031", "199 s"],
        ],
        note: "Source: project README. Time is for the whole suite.",
      },
      stack: "Python · FastAPI · Pydantic · React · TypeScript · SQLite · Anthropic API · prompt caching",
    },
    {
      slug: "ai-closer",
      title: "AI Closer",
      question: "Which question is worth asking next in a sales call?",
      summary:
        "A copilot for sales calls: it follows a Google Meet conversation, recognizes objections as they come up and suggests one grounded next move to the seller.",
      status: "In development · collaborative · private repository",
      problem: [
        "In a sales call, the moment to address an objection passes in seconds, while the seller is still talking. Notes after the call come too late, and a stream of alerts is noise.",
        "The question we are working on: can a system recognize the objection in time and offer a single suggestion based on the team’s own sales knowledge?",
      ],
      how: {
        steps: [
          "A browser extension reads the Meet captions",
          "Each line is attributed to a speaker and a role",
          "A classifier looks for objections and buying signals",
          "Guidance comes from the team’s sales knowledge base",
          "A grounding check blocks unsupported suggestions",
          "The seller sees one suggestion at a time",
        ],
        text: [],
      },
      evaluation: [
        "The test suite is hermetic: no network, no paid model and no real data. Classification experiments run on synthetic golden sets through an experiment runner that records provenance for each run.",
        "The full live path has run end to end in a Google Meet test call between team accounts, with no customer data. Quality on real sales calls has not been measured yet, so no accuracy or commercial result is claimed here.",
      ],
      stack: "Python · FastAPI · OpenAI · Supabase · PostgreSQL/pgvector · RAG · browser extension",
    },
    {
      slug: "procurement",
      title: "Procurement Intelligence",
      question: "Which purchase prices deserve a closer look?",
      summary:
        "A spend and price-intelligence platform built on 5.8 million Brazilian public purchases, used as a proxy for corporate procurement. It estimates an expected price for each purchase and flags the ones worth a second look.",
      status: "Public data · live demo · public repository",
      githubHref: GH + "procurement-intelligence",
      demoHref: "https://procurement-intelligence-mkm.streamlit.app/",
      problem: [
        "Procurement teams can’t audit every purchase. They need to know where to look first: which categories concentrate spend, and which prices sit far above what similar purchases cost.",
        "Brazil’s public procurement data (PNCP) works as a stand-in: it is open, large and as messy as real corporate procurement data.",
      ],
      results: [
        {
          value: "79.9% → 100%",
          label: "purchases with a price estimate",
          kind: "Validation set · 2025",
          note: "The median-by-item baseline needs at least five past purchases of the same item. LightGBM also estimates rare and new items. 57,452 purchases in the 2025 validation year.",
          bars: [
            { label: "Median baseline", share: 0.7991, display: "79.9%" },
            { label: "LightGBM", share: 1, display: "100%", highlight: true },
          ],
        },
        {
          value: "−34%",
          label: "error where both methods apply",
          kind: "Validation set · 2025",
          note: "Mean absolute error of log price on the 45,912 purchases the baseline covers: 1.65 → 1.09. A clustered bootstrap (5,000 resamples by item) puts the difference clearly above zero. In median percentage error the gain is smaller (78% → 68%).",
          bars: [
            { label: "Median baseline", share: 1.6506 / 1.6506, display: "1.65" },
            { label: "LightGBM", share: 1.0924 / 1.6506, display: "1.09", highlight: true },
          ],
        },
        {
          value: "+1.8%",
          label: "error change on an untouched year",
          kind: "Out-of-time test · 2026",
          note: "2026 was held out until the model was frozen and evaluated once: log-price error 1.236 vs 1.214 in validation. The model held up on data it had never seen.",
        },
        {
          value: "5.8M",
          label: "purchase records in the warehouse",
          kind: "Data scale",
          note: "5,788,938 awarded purchase items from 2022–2026, with 366k distinct items and 192k suppliers. The full pipeline runs in about 6–7 minutes on one machine.",
        },
      ],
      how: {
        steps: [
          "Daily and yearly PNCP files",
          "Bronze: raw data, schema-drift detection",
          "Silver: deduplication and revision handling",
          "Gold: star schema of purchases, items and suppliers",
          "Expected price from LightGBM; anomalies from calibrated residuals",
          "Potential savings, prioritized for human review",
        ],
        text: [
          "A Streamlit dashboard shows spend by category, supplier concentration (HHI, ABC curve), price anomalies and potential savings. The public deploy reads small, versioned validation artifacts, so it behaves the same locally and online. A flag is a reason to look, not evidence of overpricing.",
        ],
      },
      evaluation: [
        "Primary metric: mean absolute error on log price, which treats a R$10 and a R$10,000 item on the same relative scale. Secondary: RMSE, median percentage error (MedAPE), WAPE, and separate results for known and unseen items.",
        "Four supervised models were compared on the same 57,452 validation purchases, and all of them against the baseline on the subset it covers. Differences were tested with a paired bootstrap clustered by item.",
        "How to read this: a median percentage error near 70% means a single price estimate is still rough. The model is useful for ranking which purchases to review first, not for setting a fair price.",
      ],
      table: {
        caption: "Log-price error on the 45,912 purchases the baseline covers (2025)",
        head: ["Model", "MAE (log)", "MedAPE", "vs baseline"],
        rows: [
          ["LightGBM", "1.09", "68%", "−34%"],
          ["XGBoost", "1.11", "70%", "−33%"],
          ["CatBoost", "1.16", "74%", "−30%"],
          ["Ridge", "1.29", "79%", "−22%"],
          ["Median baseline", "1.65", "78%", "—"],
        ],
        note: "Source: model_validation artifacts and ADR-0016 in the project repository.",
      },
      stack: "Python · DuckDB · pandas · LightGBM · Streamlit · pytest",
    },
  ],

  pt: [
    {
      slug: "datalab-os",
      title: "DataLab OS",
      question: "Como conferir se um agente de IA calculou a métrica certa?",
      summary:
        "Um workspace analítico local em que pessoas e agentes de IA fazem perguntas de negócio, e cada resposta é recalculada por um revisor independente antes de ser aprovada.",
      status: "Prova de conceito · v0.7 · dados sintéticos · repositório público",
      githubHref: GH + "datalab-os",
      problem: [
        "Um agente de IA pode escrever um SQL que roda e devolve um número plausível — e ainda assim errado: pedidos cancelados contados como venda, um join que duplica linhas, um mês que termina um dia depois. Em análise de dados, um número errado dito com confiança causa mais estrago do que nenhuma resposta.",
        "Quis descobrir até onde agentes podem conduzir análises mantendo cada número verificável — tanto para analistas que usam o workspace quanto para clientes de IA que se conectam a ele.",
      ],
      how: {
        steps: [
          "Uma pergunta chega pelo workspace ou por um agente de IA via MCP",
          "O gateway confere identidade e política antes de qualquer ferramenta rodar",
          "A pergunta vira uma intenção validada: métrica, período, filtros",
          "O SQL é montado a partir de modelos restritos e roda só em leitura",
          "Um revisor independente recalcula e aprova ou rejeita",
          "A execução, os artefatos e os eventos ficam salvos para replay",
        ],
        text: [
          "Os mesmos serviços analíticos atendem o workspace visual e o servidor MCP, então uma pessoa e um agente que fazem a mesma pergunta passam pelas mesmas verificações. Um fluxo multiagente de ciência de dados (perfil dos dados, análise, modelo de referência, revisão) roda em LangGraph e pode ser acompanhado passo a passo no console de operações.",
        ],
      },
      evaluation: [
        "O oráculo recalcula os valores esperados a partir das linhas brutas do gerador, fixa agregados-chave e um hash dos dados e aplica mutações controladas (cancelar um pedido, mover uma data para o mês seguinte) para conferir que cada número muda como deveria.",
        "O revisor independente é testado contra respostas propositalmente erradas — denominador errado, join que duplica linhas, período deslocado em um dia, filtro ignorado, região não autorizada, linguagem causal. Cada uma precisa ser rejeitada pela verificação criada para detectá-la. Isso cobre tipos de erro conhecidos, não todo erro possível.",
        "Testes no navegador comparam cada valor exibido na tela com o resultado da API, e o servidor MCP foi exercitado com Claude Code e Codex CLI como clientes reais, para confirmar que a integração se comporta como especificado.",
        "O que isso mostra: com dados sintéticos, o sistema faz o que sua especificação diz. Ainda não mede com que frequência as respostas acertam perguntas abertas de usuários reais; essa avaliação ainda não foi feita.",
      ],
      stack: "Python · LangGraph · FastAPI · Pydantic · PostgreSQL · DuckDB · Unity Catalog OSS · Delta Lake · MCP · Next.js · React Flow · Docker",
    },
    {
      slug: "emporio",
      title: "Empório AI Assistant",
      question: "Como responder sobre preços e prazos sem inventar uma condição de venda?",
      summary:
        "Um assistente de atendimento para uma loja de música fictícia, construído como case técnico: um agente com limites claros, quatro ferramentas somente leitura, valores calculados em código e uma avaliação que decidiu o desenho final.",
      status: "Case técnico · loja fictícia · sem implantação · repositório público",
      githubHref: GH + "emporio-ai-assistant",
      problem: [
        "O atendimento de uma loja responde às mesmas perguntas todos os dias: preço, parcelamento, troca, prazo de entrega. Um assistente que chuta o valor de uma parcela ou inventa uma regra de troca assume um compromisso que a loja nunca fez.",
        "O desafio: responder apenas com base no catálogo e no manual da loja, no tom da loja — e saber quando não responder.",
      ],
      results: [
        {
          value: "28/30 vs 24/30",
          label: "manual completo vs busca BM25",
          kind: "Benchmark interno · cenários de desenvolvimento",
          note: "Comparação controlada, sem cache, uma execução de cada, 30 cenários revisados manualmente. A BM25 também teve uma falha crítica. Em um manual pequeno e estável, a busca perdia informações de que as respostas precisavam.",
          bars: [
            { label: "Manual completo", share: 28 / 30, display: "28/30", highlight: true },
            { label: "Embeddings, 4 seções", share: 25 / 30, display: "25/30" },
            { label: "BM25, 4 seções", share: 24 / 30, display: "24/30" },
          ],
        },
        {
          value: "9/10",
          label: "casos reservados, 0 falhas críticas",
          kind: "Validação reservada · execução única",
          note: "10 casos (21 mensagens de cliente) executados uma vez após o congelamento da configuração. A única falha tratou corretamente uma entrega danificada, mas omitiu a informação do manual sobre o seguro de transporte. Suíte pequena: evidência de apoio, não prova.",
        },
        {
          value: "−71%",
          label: "custo por rodada de avaliação com cache de prompt",
          kind: "Observado · execuções internas",
          note: "US$ 0,107 → US$ 0,031 nos mesmos 30 cenários, sem mudança de qualidade observada. O cache só economiza quando as chamadas acontecem com menos de cinco minutos de intervalo.",
          bars: [
            { label: "Sem cache", share: 0.1074 / 0.1074, display: "US$ 0,107" },
            { label: "Cache de 5 min", share: 0.0311 / 0.1074, display: "US$ 0,031", highlight: true },
          ],
        },
      ],
      how: {
        steps: [
          "O cliente escreve no chat",
          "Um único ciclo de agente, com no máximo quatro chamadas ao modelo por mensagem",
          "Ferramentas somente leitura buscam no catálogo e cotam preços",
          "Preços e parcelas são calculados em código",
          "A resposta cita as seções do manual usadas",
        ],
        text: [
          "O navegador conversa com um backend FastAPI que mantém sessões curtas e executa um único ciclo de modelo e ferramentas, sem framework de agentes. As ferramentas leem uma cópia local do catálogo; nenhuma ferramenta grava, envia ou acessa dados de clientes.",
        ],
        image: {
          ...EMPORIO_IMG,
          alt: "Chat do Empório AI Assistant respondendo ao preço de um violão Takamine GD20 e ao valor de cada parcela em 12x.",
        },
      },
      evaluation: [
        "Os 30 cenários de desenvolvimento foram revisados manualmente com uma rubrica que separa erros comuns de falhas críticas. Depois, a configuração foi congelada — commit, configuração, dados e rubrica registrados por hash — e executada uma única vez em 10 casos reservados, com orçamento separado. Nada foi ajustado depois.",
        "Como interpretar: os casos reservados foram escritos pelo assistente de programação depois da escolha da configuração e avaliados pelo mesmo revisor, então não são cegos nem independentes. 9/10 em uma suíte pequena sustenta a escolha de desenho; não é um SLA de produção.",
      ],
      table: {
        caption: "Execuções de desenvolvimento, 30 cenários cada (revisão 2)",
        head: ["Configuração", "Aprovados", "Críticas", "Custo", "Tempo"],
        rows: [
          ["Embeddings, 4 seções, sem cache", "25/30", "0", "US$ 0,061", "213 s"],
          ["BM25, 4 seções, sem cache", "24/30", "1", "US$ 0,059", "206 s"],
          ["Manual completo, sem cache", "28/30", "0", "US$ 0,107", "204 s"],
          ["Final: manual completo, cache de 5 min", "27/30", "0", "US$ 0,030", "194 s"],
          ["Final, repetição", "28/30", "0", "US$ 0,031", "199 s"],
        ],
        note: "Fonte: README do projeto. O tempo é o da suíte inteira.",
      },
      stack: "Python · FastAPI · Pydantic · React · TypeScript · SQLite · API da Anthropic · cache de prompt",
    },
    {
      slug: "ai-closer",
      title: "AI Closer",
      question: "Qual é a próxima pergunta que vale fazer numa conversa de vendas?",
      summary:
        "Um copiloto para reuniões de vendas: acompanha uma conversa no Google Meet, reconhece objeções quando elas aparecem e sugere ao vendedor um único próximo passo fundamentado.",
      status: "Em desenvolvimento · colaborativo · repositório privado",
      problem: [
        "Numa reunião de vendas, o momento de tratar uma objeção passa em segundos, enquanto o vendedor ainda está falando. Anotações depois da reunião chegam tarde demais, e uma sequência de alertas vira ruído.",
        "A pergunta em que estamos trabalhando: um sistema consegue reconhecer a objeção a tempo e oferecer uma única sugestão baseada no conhecimento de vendas da própria equipe?",
      ],
      how: {
        steps: [
          "Uma extensão do navegador lê as legendas do Meet",
          "Cada fala é atribuída a uma pessoa e a um papel",
          "Um classificador procura objeções e sinais de compra",
          "A orientação vem da base de conhecimento de vendas da equipe",
          "Uma verificação bloqueia sugestões sem fundamento",
          "O vendedor vê uma sugestão por vez",
        ],
        text: [],
      },
      evaluation: [
        "Os testes são herméticos: sem rede, sem modelo pago e sem dados reais. Os experimentos de classificação rodam em conjuntos sintéticos de referência, com um executor que registra a procedência de cada rodada.",
        "O fluxo completo ao vivo já rodou de ponta a ponta em uma reunião de teste no Google Meet, entre contas da equipe, sem dados de clientes. A qualidade em reuniões reais de vendas ainda não foi medida; por isso, nenhum resultado de precisão ou comercial é apresentado aqui.",
      ],
      stack: "Python · FastAPI · OpenAI · Supabase · PostgreSQL/pgvector · RAG · extensão de navegador",
    },
    {
      slug: "procurement",
      title: "Procurement Intelligence",
      question: "Como saber se um preço de compra merece uma segunda análise?",
      summary:
        "Uma plataforma de inteligência de gastos e preços construída sobre 5,8 milhões de compras públicas brasileiras, usadas como substituto para compras corporativas. Ela estima um preço esperado para cada compra e sinaliza as que merecem uma segunda análise.",
      status: "Dados públicos · demonstração no ar · repositório público",
      githubHref: GH + "procurement-intelligence",
      demoHref: "https://procurement-intelligence-mkm.streamlit.app/",
      problem: [
        "Times de compras não conseguem auditar cada compra. Precisam saber por onde começar: quais categorias concentram o gasto e quais preços estão muito acima do que compras parecidas custaram.",
        "Os dados de compras públicas do PNCP servem de substituto: são abertos, volumosos e tão bagunçados quanto os dados reais de compras de uma empresa.",
      ],
      results: [
        {
          value: "79,9% → 100%",
          label: "das compras com estimativa de preço",
          kind: "Validação · 2025",
          note: "A referência (mediana por item) exige pelo menos cinco compras anteriores do mesmo item. O LightGBM também estima itens raros e novos. 57.452 compras no ano de validação, 2025.",
          bars: [
            { label: "Mediana por item", share: 0.7991, display: "79,9%" },
            { label: "LightGBM", share: 1, display: "100%", highlight: true },
          ],
        },
        {
          value: "−34%",
          label: "de erro onde os dois métodos se aplicam",
          kind: "Validação · 2025",
          note: "Erro absoluto médio do log do preço nas 45.912 compras cobertas pela referência: 1,65 → 1,09. Um bootstrap por item (5.000 reamostragens) mostra a diferença claramente acima de zero. No erro percentual mediano, o ganho é menor (78% → 68%).",
          bars: [
            { label: "Mediana por item", share: 1.6506 / 1.6506, display: "1,65" },
            { label: "LightGBM", share: 1.0924 / 1.6506, display: "1,09", highlight: true },
          ],
        },
        {
          value: "+1,8%",
          label: "de variação do erro em um ano intocado",
          kind: "Teste fora do tempo · 2026",
          note: "2026 ficou guardado até o modelo ser congelado e foi avaliado uma única vez: erro do log do preço de 1,236, contra 1,214 na validação. O modelo se manteve em dados que nunca tinha visto.",
        },
        {
          value: "5,8 mi",
          label: "registros de compras no data warehouse",
          kind: "Escala dos dados",
          note: "5.788.938 itens de compras homologadas entre 2022 e 2026, com 366 mil itens distintos e 192 mil fornecedores. O pipeline completo roda em cerca de 6 a 7 minutos em uma única máquina.",
        },
      ],
      how: {
        steps: [
          "Arquivos diários e anuais do PNCP",
          "Bronze: dado bruto e detecção de mudança de schema",
          "Silver: remoção de duplicatas e tratamento de revisões",
          "Gold: modelo estrela de compras, itens e fornecedores",
          "Preço esperado com LightGBM; anomalias por resíduos calibrados",
          "Economia potencial, priorizada para revisão humana",
        ],
        text: [
          "Um dashboard em Streamlit mostra o gasto por categoria, a concentração de fornecedores (HHI, curva ABC), as anomalias de preço e a economia potencial. A versão pública lê artefatos de validação pequenos e versionados, então se comporta igual localmente e no ar. Um sinal é um motivo para olhar, não uma prova de sobrepreço.",
        ],
      },
      evaluation: [
        "Métrica principal: erro absoluto médio do log do preço, que coloca um item de R$ 10 e um de R$ 10.000 na mesma escala relativa. Secundárias: RMSE, erro percentual mediano (MedAPE), WAPE e resultados separados para itens conhecidos e novos.",
        "Quatro modelos supervisionados foram comparados nas mesmas 57.452 compras de validação, e todos contra a referência no subconjunto que ela cobre. As diferenças foram testadas com bootstrap pareado, reamostrando por item.",
        "Como interpretar: um erro percentual mediano perto de 70% significa que uma estimativa individual ainda é grosseira. O modelo serve para ordenar quais compras revisar primeiro, não para definir um preço justo.",
      ],
      table: {
        caption: "Erro do log do preço nas 45.912 compras cobertas pela referência (2025)",
        head: ["Modelo", "MAE (log)", "MedAPE", "vs referência"],
        rows: [
          ["LightGBM", "1,09", "68%", "−34%"],
          ["XGBoost", "1,11", "70%", "−33%"],
          ["CatBoost", "1,16", "74%", "−30%"],
          ["Ridge", "1,29", "79%", "−22%"],
          ["Mediana por item", "1,65", "78%", "—"],
        ],
        note: "Fonte: artefatos de model_validation e ADR-0016 no repositório do projeto.",
      },
      stack: "Python · DuckDB · pandas · LightGBM · Streamlit · pytest",
    },
  ],
};
