import Link from "next/link";
import Image from "next/image";
import { homeContent } from "@/content/home";
import type { Locale } from "@/lib/i18n";

export function Portrait({ locale, priority = false }: { locale: Locale; priority?: boolean }) {
  return (
    <Image
      className="portrait"
      unoptimized
      src="/brand/samurai.webp"
      width={1254}
      height={1254}
      alt={homeContent[locale].hero.portraitAlt}
      priority={priority}
    />
  );
}

/** Header + footer shared by every page. `route` is the path after the locale, e.g. "projects/emporio". */
export function Shell({
  locale,
  route = "",
  children,
}: {
  locale: Locale;
  route?: string;
  children: React.ReactNode;
}) {
  const pt = locale === "pt",
    c = homeContent[locale],
    l = c.externalLinks,
    home = "/" + locale,
    other = pt ? "en" : "pt";
  return (
    <div className="mori" id="top">
      <a className="skip" href="#main">
        {c.nav.skip}
      </a>
      <header className="wrap mast">
        <Link className="brand" href={home}>
          Matheus Mori
        </Link>
        <nav aria-label={c.nav.main}>
          <Link href={home + "#projects"}>{c.nav.projects}</Link>
          <Link href={home + "#about"}>{c.nav.about}</Link>
          <a className="gh" href={l.githubHref}>
            GitHub <i aria-hidden="true" className="diagonal" />
          </a>
          <Link
            className="lang"
            lang={pt ? "en" : "pt-BR"}
            href={"/" + other + (route && "/" + route)}
            hrefLang={pt ? "en" : "pt-BR"}
            aria-label={pt ? "Read in English" : "Ler em português"}
          >
            {other.toUpperCase()}
          </Link>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="wrap">
        <Link className="brand" href={home}>
          Matheus Mori
        </Link>
        <nav aria-label={c.nav.footer}>
          <Link className="line" href={home + "/brandbook"}>
            Branding &amp; Design
          </Link>
          <a href={l.linkedinHref}>LinkedIn</a>
          <a href={l.githubHref}>GitHub</a>
          <a href="#top">{c.nav.top}</a>
        </nav>
      </footer>
    </div>
  );
}
