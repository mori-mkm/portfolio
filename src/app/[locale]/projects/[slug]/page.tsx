import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Shell } from "@/components/mori/Shell";
import { caseLabels, caseStudies, type Result } from "@/content/projects";
import { isValidLocale, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((locale) => caseStudies[locale].map((p) => ({ locale, slug: p.slug })));

function find(locale: string, slug: string) {
  if (!isValidLocale(locale)) return null;
  const all = caseStudies[locale];
  const i = all.findIndex((p) => p.slug === slug);
  return i < 0 ? null : { locale, all, i, p: all[i] };
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const f = find(locale, slug);
  return f ? pageMeta(f.locale, "projects/" + slug, `${f.p.title} · Matheus Mori`, f.p.summary) : {};
}

/** Section with the site's 40/60 split: heading left, content right. */
function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="block split">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Single-series horizontal bars, direct-labeled; the highlighted bar is the chosen option. */
function Bars({ bars }: { bars: NonNullable<Result["bars"]> }) {
  return (
    <div className="bars" aria-hidden="true">
      {bars.map((b) => (
        <div key={b.label} className={b.highlight ? "bar on" : "bar"}>
          <span>{b.label}</span>
          <i style={{ width: `${Math.max(b.share * 100, 2)}%` }} />
          <b>{b.display}</b>
        </div>
      ))}
    </div>
  );
}

export default async function Study({ params }: Props) {
  const { locale, slug } = await params;
  const f = find(locale, slug);
  if (!f) notFound();
  const { p, all, i } = f;
  const t = caseLabels[f.locale];
  const next = all[(i + 1) % all.length];
  return (
    <Shell locale={f.locale} route={"projects/" + slug}>
      <article className="wrap case">
        <Link href={`/${locale}#projects`} className="line">
          <span aria-hidden="true">← </span>
          {t.all}
        </Link>
        <h1>{p.title}</h1>
        <p className="lead">{p.summary}</p>
        <small>{p.status}</small>
        {(p.githubHref || p.demoHref) && (
          <div className="links">
            {p.demoHref && (
              <a className="line" href={p.demoHref}>
                {t.demo}
              </a>
            )}
            {p.githubHref && (
              <a className="line" href={p.githubHref}>
                {t.github}
              </a>
            )}
          </div>
        )}

        <Part title={t.problem}>
          {p.problem.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </Part>

        <Part title={t.contribution}>
          {p.contribution.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </Part>

        {p.results && (
          <Part title={t.results}>
            <div className="results">
              {p.results.map((r) => (
                <figure key={r.label}>
                  <small className="kind">{r.kind}</small>
                  <p className="num">{r.value}</p>
                  <p className="what">{r.label}</p>
                  {r.bars && <Bars bars={r.bars} />}
                  <figcaption>{r.note}</figcaption>
                </figure>
              ))}
            </div>
          </Part>
        )}

        {p.progress && (
          <Part title={t.progress}>
            {p.progress.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </Part>
        )}

        <Part title={t.how}>
          <ol className="flow">
            {p.how.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {p.how.text.map((x) => (
            <p key={x}>{x}</p>
          ))}
          {p.how.image && <Image className="demo" unoptimized {...p.how.image} alt={p.how.image.alt} />}
        </Part>

        <Part title={t.decisions}>
          {p.decisions.map((d) => (
            <div className="decision" key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </Part>

        <Part title={t.evaluation}>
          {p.evaluation.map((x) => (
            <p key={x}>{x}</p>
          ))}
          {p.table && (
            <div className="scroll" role="region" aria-label={p.table.caption} tabIndex={0}>
              <table>
                <caption>{p.table.caption}</caption>
                <thead>
                  <tr>
                    {p.table.head.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.table.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      {r.slice(1).map((v, k) => (
                        <td key={k}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {p.table.note && <small>{p.table.note}</small>}
            </div>
          )}
        </Part>

        <Part title={t.limitations}>
          <ul className="plain">
            {p.limitations.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Part>

        <Part title={t.stack}>
          <p>{p.stack}</p>
        </Part>

        <nav className="block next" aria-label={t.next}>
          <Link className="row" href={`/${locale}/projects/${next.slug}`}>
            <small>{t.next}</small>
            <h3>{next.title}</h3>
            <span aria-hidden="true">
              <i className="diagonal" />
            </span>
          </Link>
        </nav>
      </article>
    </Shell>
  );
}
