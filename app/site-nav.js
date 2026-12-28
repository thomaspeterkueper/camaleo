'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

// All panels are <details>, so they open without JavaScript. The script closes them on
// Escape, on a click elsewhere and after a link was chosen.
function useClosing() {
  const ref = useRef(null);
  useEffect(() => {
    const open = () => [...ref.current?.querySelectorAll('details[open]') ?? []];
    const onKey = event => {
      if (event.key !== 'Escape') return;
      const last = open().pop();
      if (last) { last.open = false; last.querySelector('summary').focus(); }
    };
    const onClick = event => open().forEach(el => { if (!el.contains(event.target) || event.target.closest('a')) el.open = false; });
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);
  return ref;
}

// Marks the current area: service pages in the colour of their term, elsewhere neutral.
function Items({ tones, technologies, panels, group }) {
  const path = usePathname();
  const current = path === '/it-consulting' ? path : tones[path] ? 'services'
    : technologies.includes(path) ? 'technologies' : path.startsWith('/wissen') ? '/wissen' : null;
  const mark = key => current === key ? `current claim-tone-${tones[path] ?? 'neutral'}` : undefined;
  const panel = (key, label) => <details className="nav-panel" name={group}><summary className={mark(key)}>{label}</summary><div className={`panel panel-${key}`}>{panels[key]}</div></details>;
  const page = (href, label) => <Link href={href} className={mark(href)} aria-current={path === href ? 'page' : undefined}>{label}</Link>;
  return <>
    {panel('services', 'Leistungen')}
    {panel('technologies', 'Technologien')}
    {page('/it-consulting', 'Consulting')}
    {page('/wissen', 'Wissen & Praxis')}
    {panel('contact', 'Kontakt')}
  </>;
}

export function DesktopNav(props) {
  const ref = useClosing();
  return <nav className="nav-desktop" aria-label="Hauptnavigation" ref={ref}><Items {...props} group="menu-desktop" /></nav>;
}

export function MobileMenu(props) {
  const ref = useClosing();
  return <div className="nav-mobile" ref={ref}><details>
    <summary>Menü</summary>
    <nav aria-label="Hauptnavigation"><Items {...props} group="menu-mobile" /></nav>
  </details></div>;
}
