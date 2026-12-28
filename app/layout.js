import Link from 'next/link';
import Image from 'next/image';
import localFont from 'next/font/local';
import './globals.css';
import { siteUrl, siteDescription, robotsMetadata, organization, website } from './seo';
import JsonLd from './json-ld';
import { DesktopNav, MobileMenu } from './site-nav';
import { Symbol } from './service-pictures';
import { operator } from './legal-data';
import { areas } from './areas';
import { services } from './services';

const navData = {
  tones: Object.fromEntries(areas.map(a => ['/' + a.slug, a.claim])),
  technologies: services.map(s => '/' + s.slug)
};

// Self-hosted (SIL OFL, app/fonts/Jost-LICENSE.txt): geometric like the claim in the logo.
const heading = localFont({ src: './fonts/jost-latin-wght-normal.woff2', weight: '100 900', variable: '--font-heading', display: 'swap' });

export const metadata = {
  title: { default: 'CAMALEO | IT für Unternehmen', template: '%s | CAMALEO' },
  metadataBase: new URL(siteUrl),
  description: siteDescription,
  robots: robotsMetadata
};
export default function RootLayout({ children }) {
  return <html lang="de" className={heading.variable}><body>
    <JsonLd data={[organization, website]} />
    <a className="skip" href="#main">Zum Inhalt</a>
    <header className="header"><div className="wrap nav">
      <Link href="/" className="brand"><Image src="/brand/camaleo-logo.webp" alt="CAMALEO – menschen medien computer" width={550} height={146} unoptimized priority /></Link>
      <DesktopNav {...navData} />
      <a className="header-call" href={'tel:' + operator.phone.replace(/\s/g, '')} aria-label={'Anrufen: ' + operator.phone}><Symbol name="call" /></a>
      <MobileMenu {...navData} />
    </div></header>
    <main id="main">{children}</main>
    <footer><div className="wrap footer"><div><strong>CAMALEO</strong><p>MenschenMedienComputer</p></div><nav className="legal-nav" aria-label="Rechtliche Informationen"><a href="https://www.camaleo.de/">Bestehende Website und Kontakt</a><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></nav></div></footer>
  </body></html>;
}
