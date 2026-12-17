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
  /** Home row: one short piece of evidence. */
  proof: string;
  summary: string;
  status: string;
  githubHref?: string;
  demoHref?: string;
  problem: string[];
  contribution: string[];
  results?: Result[];
  /** Used instead of `results` when nothing can be published yet. */
  progress?: string[];
  how: { steps: string[]; text: string[]; image?: { src: string; width: number; height: number; alt: string } };
  decisions: { title: string; text: string }[];
  evaluation: string[];
  table?: Table;
  limitations: string[];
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
    contribution: "My role",
    results: "Results",
    progress: "Where it stands",
    how: "How it works",
    decisions: "Technical decisions",
    evaluation: "How I evaluated it",
    limitations: "Limitations and lessons",
    stack: "Stack",
    next: "Next project",
    github: "Code on GitHub",
    demo: "Open the live demo",
    view: "Read the case study",
  },
  pt: {
    all: "Todos os projetos",
    problem: "O problema",
    contribution: "Minha contribuição",
    results: "Resultados",
    progress: "Estágio atual",
    how: "Como funciona",
    decisions: "Decisões técnicas",
    evaluation: "Como avaliei",
    limitations: "Limitações e aprendizados",
    stack: "Tecnologias",
    next: "Próximo projeto",
    github: "Código no GitHub",
    demo: "Abrir a demonstração",
    view: "Ler o estudo de caso",
  },
};

export const caseStudies: Record<Locale, CaseStudy[]> = {
  en: [
    {
      slug: "datalab-os",
      title: "DataLab OS",
      question: "How do you check that an AI agent calculated the right metric?",
      proof: "27 deliberately broken answers, each rejected by the independent reviewer.",
      summary:
        "A local-first analytics workspace where people and AI agents ask business questions, and every answer is recalculated by an independent reviewer before it is approved.",
      status: "Proof of concept · v0.7 · synthetic data · public repository",
      githubHref: GH + "datalab-os",
      problem: [
        "An AI agent can write SQL that runs and returns a plausible number that is still wrong: cancelled orders counted as sales, a join that duplicates rows, a month that ends one day late. In analytics, a confident wrong number does more damage than no answer.",
        "I wanted to find out how far agents can go in running analyses while every figure stays checkable — by analysts who use the workspace and by AI clients that connect to it.",
      ],
      contribution: [
        "Solo project. I designed the architecture, the metric definitions, the review protocol and the test oracles, and built the backend, the governed gateway and the operations console.",
      ],
      results: [
        {
          value: "27",
          label: "broken answers rejected",
          kind: "Adversarial test suite",
          note: "Wrong denominators, duplicated joins, off-by-one periods, ignored filters, unauthorized regions, causal claims. Each tampered answer must be rejected by the specific check designed to catch it. This covers known error types, not every possible mistake.",
        },
        {
          value: "15,547",
          label: "orders in the test dataset",
          kind: "Synthetic data",
          note: "800 customers, 40 products, 23 months. Expected values are recomputed from the raw generator rows by oracle code that never imports the system under test.",
        },
        {
          value: "Rejected",
          label: "leaky model, caught by review",
          kind: "Included demo",
          note: "On the churn dataset with deliberate target leakage, the Review Lead rejects the data-science workflow; the clean dataset is approved.",
        },
        {
          value: "27/27",
          label: "real MCP protocol checks",
          kind: "Integration check · v0.7",
          note: "Claude Code and Codex CLI were used as clients. This shows the integration works as specified — not how good the analyses are.",
        },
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
      decisions: [
        {
          title: "Validated intent instead of free-form SQL",
          text: "The model never writes SQL directly. It produces an intent that is parsed and validated, and the query is assembled from restricted templates. That limits the questions the system can answer, but each answer can be checked. Ambiguous questions (“how many sales?” — orders or items?) get a clarifying question instead of a guess.",
        },
        {
          title: "The reviewer is written separately from the calculation",
          text: "The verification SQL lives in its own module, written from the metric specification rather than from the query builder, and a test enforces that it does not import the builder. A reviewer that shares code with the calculation would share its bugs.",
        },
        {
          title: "Security enforced by infrastructure, not by prompts",
          text: "Deny-by-default gateway policies, read-only database roles and short-lived per-table credentials from Unity Catalog. Agents never receive database or storage credentials.",
        },
        {
          title: "Local-first, without a paid model API",
          text: "The analytical workflows run on a laptop with Docker, so every result can be reproduced and replayed without cost or external dependencies.",
        },
      ],
      evaluation: [
        "The oracle recomputes expected values from the generator’s raw rows, pins key aggregates and a hash of the data, and runs controlled mutations (cancel an order, move a date across a month boundary) to check that every figure moves as it should.",
        "Browser smoke tests compare each value shown on screen with the API artifact. The v0.7 verification record lists 1,032 backend tests, 27/27 MCP protocol checks, 17/17 gateway browser checks and 52/52 workspace checks passing.",
        "How to read this: the system does what its specification says, on synthetic data. Test counts do not measure how well it handles open-ended questions from real users — evaluating a language model as the question parser is still in progress and not reported here.",
      ],
      limitations: [
        "Synthetic data only; no real company data has gone through it.",
        "A deliberately narrow set of metrics, grains and question shapes. Anything else is refused or clarified.",
        "Runs as a local stack; no production hardening or multi-tenancy.",
        "The check for causal wording is a lexical heuristic, not proof that an answer implies no causation.",
        "Lesson: the most useful part was writing the oracle before the generator. It forced precise metric definitions that the rest of the system could be held to.",
      ],
      stack: "Python · LangGraph · FastAPI · Pydantic · PostgreSQL · DuckDB · Unity Catalog OSS · Delta Lake · MCP · Next.js · React Flow · Docker",
    },
    {
      slug: "emporio",
      title: "Empório AI Assistant",
      question: "How can a store assistant quote prices and payment terms without making anything up?",
      proof: "9/10 on reserved cases, run once after the configuration was frozen.",
      summary:
        "A customer-support assistant for a fictional music store, built as a technical case: one bounded agent, four read-only tools, money calculated in code, and an evaluation harness that chose the final design.",
      status: "Technical case · fictional store · not deployed · public repository",
      githubHref: GH + "emporio-ai-assistant",
      problem: [
        "Store support answers the same questions every day: price, installments, exchanges, delivery times. An assistant that guesses an installment value or invents an exchange rule makes a commitment the store never made.",
        "The brief: answer only from the catalog and the store manual, in the store’s tone — and know when not to answer.",
      ],
      contribution: [
        "Solo technical case. I scoped the assistant, designed the tool boundary and the cost controls, built the evaluation harness, reviewed every run by hand and chose the final configuration from the results.",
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
      decisions: [
        {
          title: "Full manual instead of retrieval",
          text: "The manual is about 8,000 tokens. Embeddings retrieval missed sections an answer needed (contacts, delivery times); BM25 told a customer to disregard real exchange exclusions. Sending the whole manual scored best, and prompt caching made it affordable.",
        },
        {
          title: "Money never comes from the model",
          text: "Prices and installment values are computed in code with Decimal and explicit rounding. The model only repeats the values the tool returns.",
        },
        {
          title: "A fixed list of four read-only tools",
          text: "search_products, get_product, quote_price and list_categories, each with strict argument validation and no type coercion. Citations are filtered to section ids that exist.",
        },
        {
          title: "A budget ledger on every paid call",
          text: "Each call reserves its worst-case cost before it runs and settles only on complete usage data, alongside per-turn limits on model calls, tool calls, time and context size.",
        },
      ],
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
      limitations: [
        "A fictional store and a static catalog snapshot: no live inventory, orders, login, handoff to a human or deployment.",
        "Small evaluation suites; known non-critical gaps remain (metro delivery time, tracking-code format).",
        "Lesson: for a small, stable knowledge source, retrieval added failure modes without saving much. Measuring it was cheaper than arguing about it.",
      ],
      stack: "Python · FastAPI · Pydantic · React · TypeScript · SQLite · Anthropic API · prompt caching",
    },
    {
      slug: "ai-closer",
      title: "AI Closer",
      question: "Which question is worth asking next in a sales call?",
      proof: "Collaborative prototype in development · private repository.",
      summary:
        "A copilot for sales calls: it follows a Google Meet conversation, recognizes objections as they come up and suggests one grounded next move to the seller.",
      status: "In development · collaborative · private repository",
      problem: [
        "In a sales call, the moment to address an objection passes in seconds, while the seller is still talking. Notes after the call come too late, and a stream of alerts is noise.",
        "The question we are working on: can a system recognize the objection in time and offer a single suggestion based on the team’s own sales knowledge?",
      ],
      contribution: [
        "I’m the product owner and lead the technical architecture within a small team: product direction, the domain model, technical integration and the evaluation strategy.",
      ],
      progress: [
        "The core live path is implemented: meeting captions → speaker and role → objection classification → sales-knowledge lookup → grounding check → one suggestion in a sidebar.",
        "It has run end to end in a real Google Meet test call between team accounts, with no customer data.",
        "Quality has not yet been measured on real sales calls, so no accuracy or commercial results are claimed here.",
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
      decisions: [
        {
          title: "One suggestion, not a feed",
          text: "A latest-wins queue keeps only the most recent analysis, so the seller is never reading stale advice or a list of alerts.",
        },
        {
          title: "Grounding fails closed",
          text: "A suggestion is shown only when it is supported by the knowledge base. When the check fails, the sidebar shows nothing.",
        },
        {
          title: "A call is not a deal",
          text: "Calls carry evidence; outcomes belong to deals. Keeping them apart avoids learning from the wrong label when calls are later linked to results.",
        },
        {
          title: "The model sits behind a provider boundary",
          text: "The classifier can run on a local model during development or a cloud provider at runtime, without changing the rest of the pipeline.",
        },
      ],
      evaluation: [
        "The test suite is hermetic: no network, no paid model and no real data. Classification experiments run on synthetic golden sets through an experiment runner that records provenance for each run.",
        "Evaluation on real calls depends on authorization and has not been completed. Results will be published only when they can be.",
      ],
      limitations: [
        "Not yet validated on real customer conversations.",
        "Only part of the objection categories has been exercised live; long calls and real-time latency still need validation.",
        "Private, collaborative code: no repository link, transcripts or commercial data are shared here.",
      ],
      stack: "Python · FastAPI · OpenAI · Supabase · PostgreSQL/pgvector · RAG · browser extension",
    },
    {
      slug: "procurement",
      title: "Procurement Intelligence",
      question: "Which purchase prices deserve a closer look?",
      proof: "Price estimates for 100% of evaluated purchases, up from 79.9% with the baseline.",
      summary:
        "A spend and price-intelligence platform built on 5.8 million Brazilian public purchases, used as a proxy for corporate procurement. It estimates an expected price for each purchase and flags the ones worth a second look.",
      status: "Public data · live demo · public repository",
      githubHref: GH + "procurement-intelligence",
      demoHref: "https://procurement-intelligence-mkm.streamlit.app/",
      problem: [
        "Procurement teams can’t audit every purchase. They need to know where to look first: which categories concentrate spend, and which prices sit far above what similar purchases cost.",
        "Brazil’s public procurement data (PNCP) works as a stand-in: it is open, large and as messy as real corporate procurement data.",
      ],
      contribution: [
        "Solo project: the data pipeline, the price models, the validation protocol, the anomaly calibration and the dashboard.",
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
          "A Streamlit dashboard shows spend by category, supplier concentration (HHI, ABC curve), price anomalies and potential savings. The public deploy reads small, versioned validation artifacts, so it behaves the same locally and online.",
        ],
      },
      decisions: [
        {
          title: "A strict temporal split",
          text: "2024 to train, 2025 to select and tune, 2026 kept aside for one final test. A random split would leak future prices into training.",
        },
        {
          title: "LightGBM, without claiming it beat XGBoost",
          text: "The two were statistically tied (bootstrap interval included zero). LightGBM had the lowest overall error and did better on unseen items, so it was kept. Extra tuning improved error by 0.19%, inside the noise, so it was dropped.",
        },
        {
          title: "Items keyed by normalized description",
          text: "The official item code was missing in 52–81% of rows in real data, so the item key comes from the normalized description.",
        },
        {
          title: "Anomaly threshold set on 2025, never on the test year",
          text: "A purchase is flagged when its residual is above the 95th percentile calibrated in 2025. It flagged 5.0% in 2025 and 4.8% in 2026. Flags are labeled “potential savings opportunity”, never “overpricing”.",
        },
        {
          title: "No Spark, no Airflow",
          text: "DuckDB streaming yearly files on one machine was enough for three years of data. Less infrastructure, same answer.",
        },
      ],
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
      limitations: [
        "Public procurement is a proxy, not real corporate procurement data.",
        "Individual estimates remain imprecise; items never seen in training have higher error (log error 1.67 vs 1.12 for known items in 2026).",
        "Outlier cleaning is a pragmatic heuristic, and prices are not yet adjusted for inflation.",
        "A flag is a reason to look, not evidence of overpricing.",
        "Lesson: my first summary called the model a tie with the baseline. The stricter same-sample comparison showed a real error reduction — and still showed the estimates are rough. Both statements belong on the page.",
      ],
      stack: "Python · DuckDB · pandas · LightGBM · Streamlit · pytest",
    },
  ],

  pt: [
    {
      slug: "datalab-os",
      title: "DataLab OS",
      question: "Como conferir se um agente de IA calculou a métrica certa?",
      proof: "27 respostas propositalmente erradas, todas rejeitadas pelo revisor independente.",
      summary:
        "Um workspace analítico local em que pessoas e agentes de IA fazem perguntas de negócio, e cada resposta é recalculada por um revisor independente antes de ser aprovada.",
      status: "Prova de conceito · v0.7 · dados sintéticos · repositório público",
      githubHref: GH + "datalab-os",
      problem: [
        "Um agente de IA pode escrever um SQL que roda e devolve um número plausível — e ainda assim errado: pedidos cancelados contados como venda, um join que duplica linhas, um mês que termina um dia depois. Em análise de dados, um número errado dito com confiança causa mais estrago do que nenhuma resposta.",
        "Quis descobrir até onde agentes podem conduzir análises mantendo cada número verificável — tanto para analistas que usam o workspace quanto para clientes de IA que se conectam a ele.",
      ],
      contribution: [
        "Projeto individual. Desenhei a arquitetura, as definições de métricas, o protocolo de revisão e os oráculos de teste, e construí o backend, o gateway governado e o console de operações.",
      ],
      results: [
        {
          value: "27",
          label: "respostas erradas rejeitadas",
          kind: "Suíte de testes adversariais",
          note: "Denominador errado, join duplicado, período deslocado em um dia, filtro ignorado, região não autorizada, afirmação causal. Cada resposta adulterada precisa ser rejeitada pela verificação específica criada para detectá-la. Isso cobre tipos de erro conhecidos, não todo erro possível.",
        },
        {
          value: "15.547",
          label: "pedidos na base de teste",
          kind: "Dados sintéticos",
          note: "800 clientes, 40 produtos, 23 meses. Os valores esperados são recalculados a partir das linhas brutas do gerador por um oráculo que nunca importa o código testado.",
        },
        {
          value: "Rejeitado",
          label: "modelo com vazamento, detectado na revisão",
          kind: "Demonstração incluída",
          note: "Na base de churn com vazamento proposital da variável-alvo, o Review Lead rejeita o fluxo de ciência de dados; a base limpa é aprovada.",
        },
        {
          value: "27/27",
          label: "verificações reais do protocolo MCP",
          kind: "Teste de integração · v0.7",
          note: "Claude Code e Codex CLI foram usados como clientes. Isso mostra que a integração funciona como especificado — não a qualidade das análises.",
        },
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
      decisions: [
        {
          title: "Intenção validada em vez de SQL livre",
          text: "O modelo nunca escreve SQL diretamente. Ele produz uma intenção que é interpretada e validada, e a consulta é montada a partir de modelos restritos. Isso limita as perguntas que o sistema responde, mas cada resposta pode ser conferida. Perguntas ambíguas (“quantas vendas?” — pedidos ou itens?) recebem uma pergunta de esclarecimento, não um palpite.",
        },
        {
          title: "O revisor é escrito separado do cálculo",
          text: "O SQL de verificação fica em um módulo próprio, escrito a partir da especificação das métricas e não do construtor de consultas — e um teste garante que ele não importa esse construtor. Um revisor que compartilha código com o cálculo compartilha também seus erros.",
        },
        {
          title: "Segurança garantida pela infraestrutura, não pelo prompt",
          text: "Políticas que negam por padrão no gateway, papéis de banco somente leitura e credenciais temporárias por tabela emitidas pelo Unity Catalog. Os agentes nunca recebem credenciais de banco ou de armazenamento.",
        },
        {
          title: "Local, sem API de modelo paga",
          text: "Os fluxos analíticos rodam em um notebook com Docker, então qualquer resultado pode ser reproduzido e reexecutado sem custo nem dependência externa.",
        },
      ],
      evaluation: [
        "O oráculo recalcula os valores esperados a partir das linhas brutas do gerador, fixa agregados-chave e um hash dos dados e aplica mutações controladas (cancelar um pedido, mover uma data para o mês seguinte) para conferir que cada número muda como deveria.",
        "Testes no navegador comparam cada valor exibido na tela com o artefato da API. O registro de verificação da v0.7 lista 1.032 testes de backend, 27/27 verificações do protocolo MCP, 17/17 verificações do gateway no navegador e 52/52 do workspace.",
        "Como interpretar: o sistema faz o que sua especificação diz, com dados sintéticos. A quantidade de testes não mede como ele lida com perguntas abertas de usuários reais — a avaliação de um modelo de linguagem como intérprete das perguntas ainda está em andamento e não é reportada aqui.",
      ],
      limitations: [
        "Somente dados sintéticos; nenhum dado real de empresa passou pelo sistema.",
        "Um conjunto propositalmente restrito de métricas, granularidades e formatos de pergunta. O restante é recusado ou esclarecido.",
        "Roda como uma stack local; sem endurecimento para produção nem múltiplos clientes.",
        "A verificação de linguagem causal é uma heurística léxica, não uma prova de que a resposta não sugere causalidade.",
        "Aprendizado: a parte mais útil foi escrever o oráculo antes do gerador de dados. Isso obrigou a definir as métricas com precisão — e o resto do sistema passou a ser cobrado contra essas definições.",
      ],
      stack: "Python · LangGraph · FastAPI · Pydantic · PostgreSQL · DuckDB · Unity Catalog OSS · Delta Lake · MCP · Next.js · React Flow · Docker",
    },
    {
      slug: "emporio",
      title: "Empório AI Assistant",
      question: "Como responder sobre preços e prazos sem inventar uma condição de venda?",
      proof: "9/10 nos casos reservados, executados uma única vez após congelar a configuração.",
      summary:
        "Um assistente de atendimento para uma loja de música fictícia, construído como case técnico: um agente com limites claros, quatro ferramentas somente leitura, valores calculados em código e uma avaliação que decidiu o desenho final.",
      status: "Case técnico · loja fictícia · sem implantação · repositório público",
      githubHref: GH + "emporio-ai-assistant",
      problem: [
        "O atendimento de uma loja responde às mesmas perguntas todos os dias: preço, parcelamento, troca, prazo de entrega. Um assistente que chuta o valor de uma parcela ou inventa uma regra de troca assume um compromisso que a loja nunca fez.",
        "O desafio: responder apenas com base no catálogo e no manual da loja, no tom da loja — e saber quando não responder.",
      ],
      contribution: [
        "Case técnico individual. Defini o escopo do assistente, desenhei os limites das ferramentas e os controles de custo, construí a avaliação, revisei cada execução manualmente e escolhi a configuração final a partir dos resultados.",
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
      decisions: [
        {
          title: "Manual completo em vez de busca",
          text: "O manual tem cerca de 8 mil tokens. A busca por embeddings deixou de fora seções necessárias (contatos, prazos de entrega); a BM25 orientou um cliente a desconsiderar exceções reais de troca. Enviar o manual inteiro teve o melhor resultado, e o cache de prompt tornou isso viável em custo.",
        },
        {
          title: "Valores nunca vêm do modelo",
          text: "Preços e parcelas são calculados em código, com Decimal e arredondamento explícito. O modelo apenas repete os valores devolvidos pela ferramenta.",
        },
        {
          title: "Uma lista fixa de quatro ferramentas somente leitura",
          text: "search_products, get_product, quote_price e list_categories, com validação estrita de argumentos e sem conversão automática de tipos. As citações são filtradas para seções que existem.",
        },
        {
          title: "Controle de orçamento em toda chamada paga",
          text: "Cada chamada reserva seu custo máximo antes de rodar e só é liquidada com os dados completos de uso, junto com limites por mensagem para chamadas ao modelo, chamadas de ferramenta, tempo e tamanho do contexto.",
        },
      ],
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
      limitations: [
        "Loja fictícia e catálogo estático: sem estoque em tempo real, pedidos, login, transferência para atendente humano ou implantação.",
        "Suítes de avaliação pequenas; restam lacunas não críticas conhecidas (prazo de entrega metropolitano, formato do código de rastreio).",
        "Aprendizado: para uma base de conhecimento pequena e estável, a busca acrescentou modos de falha sem economizar muito. Medir saiu mais barato do que discutir.",
      ],
      stack: "Python · FastAPI · Pydantic · React · TypeScript · SQLite · API da Anthropic · cache de prompt",
    },
    {
      slug: "ai-closer",
      title: "AI Closer",
      question: "Qual é a próxima pergunta que vale fazer numa conversa de vendas?",
      proof: "Protótipo colaborativo em desenvolvimento · repositório privado.",
      summary:
        "Um copiloto para reuniões de vendas: acompanha uma conversa no Google Meet, reconhece objeções quando elas aparecem e sugere ao vendedor um único próximo passo fundamentado.",
      status: "Em desenvolvimento · colaborativo · repositório privado",
      problem: [
        "Numa reunião de vendas, o momento de tratar uma objeção passa em segundos, enquanto o vendedor ainda está falando. Anotações depois da reunião chegam tarde demais, e uma sequência de alertas vira ruído.",
        "A pergunta em que estamos trabalhando: um sistema consegue reconhecer a objeção a tempo e oferecer uma única sugestão baseada no conhecimento de vendas da própria equipe?",
      ],
      contribution: [
        "Sou product owner e lidero a arquitetura técnica em uma equipe pequena: direção do produto, modelo de domínio, integração técnica e estratégia de avaliação.",
      ],
      progress: [
        "O fluxo principal ao vivo está implementado: legendas da reunião → quem fala e com qual papel → classificação de objeções → consulta ao conhecimento de vendas → verificação de fundamentação → uma sugestão na barra lateral.",
        "Ele já rodou de ponta a ponta em uma reunião real de teste no Google Meet, entre contas da equipe, sem dados de clientes.",
        "A qualidade ainda não foi medida em reuniões reais de vendas; por isso, nenhum resultado de precisão ou comercial é apresentado aqui.",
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
      decisions: [
        {
          title: "Uma sugestão, não um feed",
          text: "Uma fila que mantém só a análise mais recente garante que o vendedor nunca leia um conselho desatualizado ou uma lista de alertas.",
        },
        {
          title: "Na dúvida, nada aparece",
          text: "Uma sugestão só é exibida quando tem respaldo na base de conhecimento. Se a verificação falha, a barra lateral fica vazia.",
        },
        {
          title: "Reunião não é negócio fechado",
          text: "Reuniões trazem evidências; o resultado pertence ao negócio (deal). Separar os dois evita aprender com o rótulo errado quando as reuniões forem ligadas aos resultados.",
        },
        {
          title: "O modelo fica atrás de uma interface de provedor",
          text: "O classificador pode usar um modelo local no desenvolvimento ou um provedor em nuvem na execução, sem mudar o resto do fluxo.",
        },
      ],
      evaluation: [
        "Os testes são herméticos: sem rede, sem modelo pago e sem dados reais. Os experimentos de classificação rodam em conjuntos sintéticos de referência, com um executor que registra a procedência de cada rodada.",
        "A avaliação com reuniões reais depende de autorização e ainda não foi concluída. Os resultados só serão publicados quando puderem ser.",
      ],
      limitations: [
        "Ainda não validado em conversas reais com clientes.",
        "Só parte das categorias de objeção foi exercitada ao vivo; reuniões longas e a latência em tempo real ainda precisam de validação.",
        "Código privado e colaborativo: nenhum link de repositório, transcrição ou dado comercial é compartilhado aqui.",
      ],
      stack: "Python · FastAPI · OpenAI · Supabase · PostgreSQL/pgvector · RAG · extensão de navegador",
    },
    {
      slug: "procurement",
      title: "Procurement Intelligence",
      question: "Como saber se um preço de compra merece uma segunda análise?",
      proof: "Estimativa de preço para 100% das compras avaliadas, contra 79,9% da referência.",
      summary:
        "Uma plataforma de inteligência de gastos e preços construída sobre 5,8 milhões de compras públicas brasileiras, usadas como substituto para compras corporativas. Ela estima um preço esperado para cada compra e sinaliza as que merecem uma segunda análise.",
      status: "Dados públicos · demonstração no ar · repositório público",
      githubHref: GH + "procurement-intelligence",
      demoHref: "https://procurement-intelligence-mkm.streamlit.app/",
      problem: [
        "Times de compras não conseguem auditar cada compra. Precisam saber por onde começar: quais categorias concentram o gasto e quais preços estão muito acima do que compras parecidas custaram.",
        "Os dados de compras públicas do PNCP servem de substituto: são abertos, volumosos e tão bagunçados quanto os dados reais de compras de uma empresa.",
      ],
      contribution: [
        "Projeto individual: pipeline de dados, modelos de preço, protocolo de validação, calibração de anomalias e dashboard.",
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
          "Um dashboard em Streamlit mostra o gasto por categoria, a concentração de fornecedores (HHI, curva ABC), as anomalias de preço e a economia potencial. A versão pública lê artefatos de validação pequenos e versionados, então se comporta igual localmente e no ar.",
        ],
      },
      decisions: [
        {
          title: "Separação temporal rígida",
          text: "2024 para treinar, 2025 para escolher e ajustar, 2026 guardado para um único teste final. Uma divisão aleatória deixaria preços futuros vazarem para o treino.",
        },
        {
          title: "LightGBM, sem dizer que superou o XGBoost",
          text: "Os dois empataram estatisticamente (o intervalo do bootstrap incluía zero). O LightGBM teve o menor erro geral e foi melhor em itens novos, por isso ficou. O ajuste extra de hiperparâmetros melhorou o erro em 0,19%, dentro do ruído, e foi descartado.",
        },
        {
          title: "Itens identificados pela descrição normalizada",
          text: "O código oficial do item estava ausente em 52% a 81% das linhas nos dados reais, então a chave do item vem da descrição normalizada.",
        },
        {
          title: "Limite de anomalia definido em 2025, nunca no ano de teste",
          text: "Uma compra é sinalizada quando seu resíduo passa do percentil 95 calibrado em 2025. Foram sinalizadas 5,0% em 2025 e 4,8% em 2026. Os sinais são chamados de “oportunidade de economia potencial”, nunca de “sobrepreço”.",
        },
        {
          title: "Sem Spark, sem Airflow",
          text: "DuckDB lendo os arquivos anuais em streaming numa única máquina bastou para três anos de dados. Menos infraestrutura, mesma resposta.",
        },
      ],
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
      limitations: [
        "Compras públicas são um substituto, não dados reais de compras corporativas.",
        "As estimativas individuais continuam imprecisas; itens nunca vistos no treino têm erro maior (erro do log de 1,67 contra 1,12 para itens conhecidos em 2026).",
        "A limpeza de valores extremos é uma heurística pragmática, e os preços ainda não são corrigidos pela inflação.",
        "Um sinal é um motivo para olhar, não uma prova de sobrepreço.",
        "Aprendizado: meu primeiro resumo dizia que o modelo empatava com a referência. A comparação mais rigorosa, na mesma amostra, mostrou uma redução real do erro — e também mostrou que as estimativas ainda são grosseiras. As duas afirmações precisam estar na página.",
      ],
      stack: "Python · DuckDB · pandas · LightGBM · Streamlit · pytest",
    },
  ],
};
