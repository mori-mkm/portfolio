import Image from "next/image";
import { notFound } from "next/navigation";
import { Shell, Portrait } from "@/components/mori/Shell";
import { Palette } from "@/components/mori/Palette";
import { caseStudies } from "@/content/projects";
import { isValidLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const copy = {
  en: {
    description: "The Samurai & Órbita visual identity: concept, characters, palette, typography and illustration language.",
    lead: "The samurai chooses what to investigate. Órbita helps measure, test and verify.",
    symbol: "Download symbol (SVG)",
    guide: "Design guide, in Portuguese (MD)",
    conceptTitle: "Concept",
    concept: [
      "Samurai & Órbita is the visual series behind Matheus Mori’s work in statistics, data and AI. It pairs a human who judges with an instrument that measures.",
      "The style borrows from Swiss typography and editorial minimalism for structure, and from Chinese ink painting, Japanese retrofuturism and scientific illustration for character. One focus per piece, generous empty space, text aligned left.",
    ],
    charactersTitle: "The characters",
    samurai: ["Samurai", "Discipline and judgment. He decides which question matters and looks closely before acting — a statistician’s habit drawn as a person."],
    orbita: ["Órbita", "Three elliptical rings on different planes, a small black bead and a red core. It stands for systems and models: useful, precise, and always under observation."],
    paletteTitle: "Palette",
    palette: "Black shapes the drawing, gray sets the hierarchy, and red marks one detail — usually Órbita’s core. The warm white is the paper between the strokes.",
    typeTitle: "Typography",
    type: "DM Sans throughout: Regular 400 for reading, Medium 500 for headings, SemiBold 600 for the signature. Monospace only for code.",
    illustrationTitle: "Illustration language",
    illustration: [
      "Black ink, gray washes and dry brush on warm white, with edges that dissolve into the page. The texture ends where the drawing ends.",
      "In a portrait, only the samurai and the symbol. In a scene, the frame opens: hands at work and only the instruments the story needs.",
    ],
    applicationsTitle: "In use",
    applications: "Applications follow one rule: the idea first, the evidence one step away. A project is introduced by a question; the numbers live on its page.",
    sampleLabel: "Project entry",
    figureLabel: "Result figure",
    scenesTitle: "From sketch to field test",
    scenes: "In the workshop, the team adjusts a scale model. In the valley, the samurai times the crossing. The bridge connects both pages of the original series.",
    scenesNote: "Portuguese-language examples from the original LinkedIn series; the headlines are part of the artwork.",
    sceneAlts: [
      "LinkedIn carousel cover, in Portuguese: “The agent isn’t the bottleneck. The environment is.” The samurai and Órbita assistants adjust a scale model of a railway bridge.",
      "LinkedIn carousel cover, in Portuguese: “Verification is a skill.” In a valley, the samurai times a train crossing the bridge while Órbita assistants record the test.",
    ],
  },
  pt: {
    description: "A identidade visual Samurai & Órbita: conceito, personagens, paleta, tipografia e linguagem de ilustração.",
    lead: "O samurai escolhe o que investigar. Órbita ajuda a medir, testar e conferir.",
    symbol: "Baixar símbolo (SVG)",
    guide: "Guia visual (MD)",
    conceptTitle: "Conceito",
    concept: [
      "Samurai & Órbita é a série visual que apresenta o trabalho de Matheus Mori com estatística, dados e inteligência artificial. Ela junta alguém que julga a um instrumento que mede.",
      "A estrutura vem da tipografia suíça e do minimalismo editorial; o caráter, da pintura a nanquim chinesa, do retrofuturismo japonês e da ilustração científica. Um foco por peça, muito espaço livre, texto alinhado à esquerda.",
    ],
    charactersTitle: "Os personagens",
    samurai: ["Samurai", "Disciplina e julgamento. Ele decide qual pergunta importa e observa com atenção antes de agir — o hábito de um estatístico desenhado como pessoa."],
    orbita: ["Órbita", "Três anéis elípticos em planos diferentes, uma pequena conta preta e um núcleo vermelho. Representa sistemas e modelos: úteis, precisos e sempre sob observação."],
    paletteTitle: "Paleta",
    palette: "O preto desenha, o cinza organiza e o vermelho marca um único detalhe — em geral, o núcleo de Órbita. O branco quente é o papel entre as pinceladas.",
    typeTitle: "Tipografia",
    type: "DM Sans em tudo: Regular 400 para leitura, Medium 500 para títulos e SemiBold 600 para a assinatura. Fonte monoespaçada só para código.",
    illustrationTitle: "Linguagem de ilustração",
    illustration: [
      "Nanquim preto, aguadas cinza e pincel seco sobre branco quente, com bordas que se dissolvem no papel. A textura termina onde o desenho termina.",
      "No retrato, só o samurai e o símbolo. Na cena, o enquadramento se abre: mãos trabalhando e apenas os instrumentos de que a história precisa.",
    ],
    applicationsTitle: "Aplicações",
    applications: "As aplicações seguem uma regra: primeiro a ideia, a evidência a um passo. Um projeto é apresentado por uma pergunta; os números ficam na página dele.",
    sampleLabel: "Entrada de projeto",
    figureLabel: "Figura de resultado",
    scenesTitle: "Do desenho ao teste",
    scenes: "Na oficina, a equipe ajusta a maquete. No vale, o samurai cronometra a travessia. A ponte liga as duas páginas da série original.",
    scenesNote: "",
    sceneAlts: [
      "Capa de carrossel: “O agente não é o gargalo. O ambiente é.” O samurai e assistentes Órbita ajustam a maquete de uma ponte ferroviária.",
      "Capa de carrossel: “Verificação é uma skill.” No vale, o samurai cronometra um trem atravessando a ponte enquanto assistentes Órbita registram o teste.",
    ],
  },
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return pageMeta(locale, "brandbook", "Branding & Design · Matheus Mori", copy[locale].description);
}

export default async function Brand({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const pt = locale === "pt";
  const t = copy[locale];
  const sample = caseStudies[locale][0];
  const figure = caseStudies[locale][3].results![0];
  return (
    <Shell locale={locale} route="brandbook">
      <div className="wrap book">
        <div className="intro">
          <div>
            <p>Branding &amp; Design</p>
            <h1>
              Samurai <span>&amp; Órbita</span>
            </h1>
            <p className="lead">{t.lead}</p>
            <div className="links">
              <a className="line" download href="/brand/orbita.svg">
                {t.symbol}
              </a>
              <a className="line" download href="/brand/DESIGN.md">
                {t.guide}
              </a>
            </div>
          </div>
          <Image unoptimized priority width={240} height={220} src="/brand/orbita.svg" alt={pt ? "Símbolo de Órbita" : "The Órbita symbol"} />
        </div>

        <section className="block split">
          <h2>{t.conceptTitle}</h2>
          <div>
            <p className="lead">{t.concept[0]}</p>
            <p>{t.concept[1]}</p>
          </div>
        </section>

        <section className="block split">
          <div>
            <h2>{t.charactersTitle}</h2>
            <div className="decision">
              <h3>{t.samurai[0]}</h3>
              <p>{t.samurai[1]}</p>
            </div>
            <div className="decision">
              <h3>{t.orbita[0]}</h3>
              <p>{t.orbita[1]}</p>
            </div>
          </div>
          <Portrait locale={locale} />
        </section>

        <section className="block split">
          <h2>{t.paletteTitle}</h2>
          <div>
            <p>{t.palette}</p>
            <Palette pt={pt} />
          </div>
        </section>

        <section className="block split">
          <h2>{t.typeTitle}</h2>
          <div>
            <p className="specimen">
              DM Sans<span>Aa 0123</span>
            </p>
            <p className="weights">
              <span style={{ fontWeight: 400 }}>Regular 400</span>
              <span style={{ fontWeight: 500 }}>Medium 500</span>
              <span style={{ fontWeight: 600 }}>SemiBold 600</span>
            </p>
            <p>{t.type}</p>
          </div>
        </section>

        <section className="block split">
          <h2>{t.illustrationTitle}</h2>
          <div>
            {t.illustration.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
        </section>

        <section className="block split">
          <h2>{t.applicationsTitle}</h2>
          <div>
            <p>{t.applications}</p>
            <div className="sample">
              <small>{t.sampleLabel}</small>
              <div className="row">
                <h3>{sample.title}</h3>
                <p>{sample.question}</p>
                <span aria-hidden="true">
                  <i className="diagonal" />
                </span>
              </div>
            </div>
            <div className="sample">
              <small>{t.figureLabel}</small>
              <figure className="results">
                <small className="kind">{figure.kind}</small>
                <p className="num">{figure.value}</p>
                <p className="what">{figure.label}</p>
              </figure>
            </div>
          </div>
        </section>

        <section className="block">
          <h2>{t.scenesTitle}</h2>
          <p className="lead">{t.scenes}</p>
          {t.scenesNote && <small>{t.scenesNote}</small>}
          <div className="prints">
            {["oficina", "teste"].map((key, i) => (
              <a key={key} href={"/brand/" + key + ".webp"}>
                <Image unoptimized src={"/brand/" + key + ".webp"} width={1122} height={1402} alt={t.sceneAlts[i]} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </Shell>
  );
}
