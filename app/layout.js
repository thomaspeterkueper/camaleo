import Link from 'next/link';
import Image from 'next/image';
import './globals.css';

export const metadata = {
  title: { default: 'CAMALEO | IT für Unternehmen', template: '%s | CAMALEO' },
  description: 'IT-Beratung, Cloud, Sicherheit, IT-Betreuung, Kommunikation und digitale Lösungen für Unternehmen.',
  robots: { index: false, follow: false }
};
export default function RootLayout({ children }) {
  return <html lang="de"><body>
    <a className="skip" href="#main">Zum Inhalt</a>
    <header className="header"><div className="wrap nav">
      <Link href="/" className="brand"><Image src="/brand/camaleo-logo.webp" alt="CAMALEO – menschen medien computer" width={550} height={146} unoptimized priority /></Link>
      <nav aria-label="Hauptnavigation"><Link href="/#leistungen">Leistungen</Link><Link href="/#technologien">Technologien</Link><Link href="/it-consulting">Consulting</Link><Link href="/#kontakt">Kontakt</Link></nav>
    </div></header>
    <main id="main">{children}</main>
    <footer><div className="wrap footer"><div><strong>CAMALEO</strong><p>MenschenMedienComputer · Website-Entwurf</p></div><nav className="legal-nav" aria-label="Rechtliche Informationen"><a href="https://www.camaleo.de/">Bestehende Website und Kontakt</a><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></nav></div></footer>
  </body></html>;
}
