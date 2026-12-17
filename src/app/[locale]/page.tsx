import Link from "next/link";
import { notFound } from "next/navigation";
import { homeContent } from "@/content/home";
import { caseStudies } from "@/content/projects";
import { isValidLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Shell, Portrait } from "@/components/mori/Shell";
import { ContactForm } from "@/components/forms/ContactForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const m = homeContent[locale].meta;
  return pageMeta(locale, "", m.title, m.description);
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const c = homeContent[locale];
  const a = c.about;
  return (
    <Shell locale={locale}>
      <section className="wrap hero">
        <div>
          <h1>
            {c.hero.line1}
            <span>{c.hero.line2}</span>
          </h1>
          <p>{c.hero.lead}</p>
          <a className="line action" href="#projects">
            {c.hero.cta} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Portrait locale={locale} priority />
      </section>

      <section className="wrap block" id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">{c.projectsTitle}</h2>
        {caseStudies[locale].map((p) => (
          <Link className="row" href={`/${locale}/projects/${p.slug}`} key={p.slug}>
            <h3>{p.title}</h3>
            <div>
              <p>{p.question}</p>
              <small>{p.proof}</small>
            </div>
            <span aria-hidden="true">
              <i className="diagonal" />
            </span>
          </Link>
        ))}
      </section>

      <section className="wrap block split" id="about" aria-labelledby="about-title">
        <h2 id="about-title">{a.title}</h2>
        <div>
          <p className="lead">{a.lead}</p>
          {a.paragraphs.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <details id="experience">
            <summary>{a.experienceTitle}</summary>
            {c.experience.map((x) => (
              <article key={x.company}>
                <h3>{x.company}</h3>
                <small>
                  {x.period} · {x.role}
                </small>
                <p>{x.description}</p>
              </article>
            ))}
          </details>
          <details id="impact">
            <summary>{a.impactTitle}</summary>
            <dl className="impact">
              {c.impact.map((x) => (
                <div key={x.value}>
                  <dt>{x.value}</dt>
                  <dd>{x.description}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details id="other-work">
            <summary>{a.otherWorkTitle}</summary>
            {c.otherWork.map((x) => (
              <article key={x.title}>
                <h3>{x.title}</h3>
                <small>{x.context}</small>
                <p>{x.description}</p>
                {x.evidence && <p>{x.evidence}</p>}
                <div className="links">
                  {x.links.map((l) => (
                    <a className="line" key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </details>
          <details id="methods">
            <summary>{a.methodsTitle}</summary>
            {c.methods.map((g) => (
              <article key={g.title}>
                <small>{g.title}</small>
                <p>{g.items.join(" · ")}</p>
              </article>
            ))}
          </details>
        </div>
      </section>

      <section className="wrap block split" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{c.contactSection.title}</h2>
        <div>
          <p className="lead">{c.contactSection.lead}</p>
          <a className="line" href={c.externalLinks.linkedinHref}>
            {c.contactSection.linkedin}
          </a>
          <details>
            <summary>{c.contactSection.formToggle}</summary>
            <ContactForm locale={locale} {...c.contact} />
          </details>
        </div>
      </section>
    </Shell>
  );
}
