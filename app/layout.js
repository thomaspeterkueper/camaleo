import Link from 'next/link';
import Image from 'next/image';
import { services } from './services';
import './globals.css';

export const metadata = {
  title: { default: 'CAMALEO | IT für Unternehmen', template: '%s | CAMALEO' },
  description: 'Microsoft 365, Cybersecurity und Cloud-Telefonie für Unternehmen.',
  robots: { index: false, follow: false }
};
export default function RootLayout({ children }) {
  return <html lang="de"><body>
    <a className="skip" href="#main">Zum Inhalt</a>
    <header className="header"><div className="wrap nav">
      <Link href="/" className="brand"><Image src="/brand/camaleo-logo.webp" alt="CAMALEO – menschen medien computer" width={550} height={146} unoptimized priority /></Link>
      <nav aria-label="Hauptnavigation">{services.map(s => <Link key={s.slug} href={'/' + s.slug}>{s.name}</Link>)}</nav>
    </div></header>
    <main id="main">{children}</main>
    <footer><div className="wrap footer"><div><strong>CAMALEO</strong><p>MenschenMedienComputer · Website-Entwurf</p></div><a href="https://www.camaleo.de/">Bestehende Website und Kontakt</a></div></footer>
  </body></html>;
}
