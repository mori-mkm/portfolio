import Link from "next/link";
import "./globals.css";

export const metadata = { title: "404 · Matheus Mori" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap case">
          <h1>404</h1>
          <p className="lead">This page doesn’t exist. · Esta página não existe.</p>
          <p className="links">
            <Link className="line" href="/en">English</Link>
            <Link className="line" href="/pt">Português</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
