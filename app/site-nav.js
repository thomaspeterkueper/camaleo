'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const links = [
  ['/#leistungen', 'Leistungen'], ['/#technologien', 'Technologien'], ['/it-consulting', 'Consulting'],
  ['/wissen', 'Wissen & Praxis'], ['/#kontakt', 'Kontakt']
];

// Marks the menu item of the current page. On service pages in the colour of its term
// (tones: path -> people | media | computer), elsewhere neutral.
function Links({ tones, technologies }) {
  const path = usePathname();
  const current = path === '/it-consulting' ? path
    : tones[path] ? '/#leistungen'
    : technologies.includes(path) ? '/#technologien'
    : path.startsWith('/wissen') ? '/wissen' : null;
  return links.map(([href, label]) => <Link key={href} href={href}
    className={current === href ? `current claim-tone-${tones[path] ?? 'neutral'}` : undefined}
    aria-current={current !== href ? undefined : path === href ? 'page' : 'true'}>{label}</Link>);
}

export function DesktopNav(props) {
  return <nav className="nav-desktop" aria-label="Hauptnavigation"><Links {...props} /></nav>;
}

// <details> also opens without JavaScript; the script only closes it again.
export function MobileMenu(props) {
  const menu = useRef(null);
  useEffect(() => {
    const close = event => {
      const el = menu.current;
      if (!el?.open) return;
      if (event.type === 'keydown') {
        if (event.key === 'Escape') { el.open = false; el.querySelector('summary').focus(); }
      } else if (!el.contains(event.target)) el.open = false;
    };
    document.addEventListener('keydown', close);
    document.addEventListener('click', close);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('click', close); };
  }, []);
  return <details className="nav-mobile" ref={menu}>
    <summary>Menü</summary>
    <nav aria-label="Hauptnavigation" onClick={event => { if (event.target.closest('a')) menu.current.open = false; }}><Links {...props} /></nav>
  </details>;
}
