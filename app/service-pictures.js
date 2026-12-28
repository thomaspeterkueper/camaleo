// One small explanatory picture per service on the start page. Decorative for screen
// readers: the question and text next to it say the same. Colours come from home.css.
const At = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const hex = r => [0, 1, 2, 3, 4, 5].map(i => [Math.sin(i * Math.PI / 3) * r, -Math.cos(i * Math.PI / 3) * r].map(n => n.toFixed(1)).join(',')).join(' ');
const Hexagon = ({ r }) => <polygon className="pic-accent" points={hex(r)} />;
const Arrow = ({ from, to, y, className }) => { const d = to > from ? -1 : 1; return <path className={className} fill="none" d={`M${from} ${y}H${to}M${to + 7 * d} ${y - 6}L${to} ${y}L${to + 7 * d} ${y + 6}`} />; };
const Label = ({ x, y = 111, children }) => <text x={x} y={y} textAnchor="middle">{children}</text>;
const Check = () => <g className="pic-badge"><circle r="10" /><path d="M-4.5 .5L-1.3 4L5 -3.5" /></g>;
const Alert = () => <g className="pic-badge"><circle r="10" /><path d="M0 -5V1M0 5V5.1" /></g>;
const Envelope = () => <><rect x="-21" y="-14" width="42" height="28" rx="2" /><path fill="none" d="M-21 -13L0 4L21 -13" /></>;
const Person = () => <><path d="M-17 21a17 17 0 0 1 34 0z" /><circle cy="-9" r="9.5" /></>;
const House = () => <><path d="M-21 0L0 -19L21 0H15V19H-15V0z" /><path className="pic-accent" d="M-5 19V6H5V19z" /></>;
const Office = () => <><rect x="-16" y="-22" width="32" height="44" /><path className="pic-accent-line" d="M-8 -13H-3M3 -13H8M-8 -3H-3M3 -3H8M-8 7H-3M3 7H8" /></>;
const Mobile = () => <><rect x="-11" y="-20" width="22" height="40" rx="4" /><path d="M-3 14H3" /></>;
const Screen = ({ children }) => <><path fill="none" d="M0 17V26M-12 26H12" /><rect x="-29" y="-23" width="58" height="40" rx="3" /><At x={0} y={-3}>{children}</At></>;
const Sheet = () => <><path d="M-17 -23H8L17 -14V23H-17z" /><path fill="none" d="M-9 -8H9M-9 1H9M-9 10H3" /></>;
const Drum = ({ accent }) => <><path className={accent ? 'pic-accent' : undefined} d="M-24 -20a24 8 0 0 1 48 0V20a24 8 0 0 1 -48 0z" /><path fill="none" d="M-24 -20a24 8 0 0 0 48 0M-24 0a24 8 0 0 0 48 0" /></>;
const Shield = () => <><path className="pic-accent" d="M0 -29L22 -20V2C22 16 11 25 0 30C-11 25 -22 16 -22 2V-20z" /><path className="pic-tick" d="M-9 1L-2 8L10 -7" /></>;
const Phone = () => <><path className="pic-accent" d="M-20 -8H20L30 30H-30z" /><circle cy="12" r="9" /><path className="pic-solid" d="M-32 -6C-32 -34 32 -34 32 -6H17C17 -16 -17 -16 -17 -6z" /></>;
const Router = () => <><path fill="none" d="M-16 -6V-26M16 -6V-26" /><rect className="pic-accent" x="-28" y="-6" width="56" height="30" rx="4" /><path fill="none" d="M-16 9H-15.9M-7 9H-6.9M3 9H16" /></>;
const Gear = () => <>{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} className="pic-tooth" d="M0 -12V-18" transform={`rotate(${a})`} />)}<circle className="pic-accent" r="13" /><circle r="4.5" /></>;

const pictures = {
  'it-sicherheit': <>
    <path fill="none" d="M62 36H112M62 84H96M96 76V92" /><Arrow from={168} to={206} y={60} />
    <At x={38} y={36}><Envelope /></At><At x={38} y={84}><Envelope /></At><At x={59} y={70}><Alert /></At>
    <At x={140} y={58} s={1.45}><Shield /></At>
    <At x={238} y={60} s={1.25}><Person /></At>
  </>,
  'it-betreuung': <>
    <Arrow from={84} to={106} y={48} /><Arrow from={174} to={196} y={48} />
    <At x={46} y={48}><Screen><Alert /></Screen></At><At x={140} y={48} s={1.35}><Gear /></At><At x={234} y={48}><Screen><Check /></Screen></At>
    <Label x={46}>Meldung</Label><Label x={140}>Wartung</Label><Label x={234}>Arbeitstag</Label>
  </>,
  'it-consulting': <>
    <path fill="none" d="M140 24V92M116 92H164M68 20L212 32M68 20L44 58M68 20L92 58M212 32L188 70M212 32L236 70" />
    <circle className="pic-accent" cx="140" cy="26" r="6" />
    <ellipse cx="62" cy="53" rx="11" ry="4.5" /><ellipse cx="62" cy="47" rx="11" ry="4.5" /><ellipse cx="78" cy="53" rx="11" ry="4.5" />
    <At x={212} y={55}><Hexagon r={16} /></At>
    <path d="M38 58H98a30 13 0 0 1 -60 0zM182 70H242a30 13 0 0 1 -60 0z" />
    <Label x={68}>Kosten</Label><Label x={212}>Nutzen</Label>
  </>,
  'cloud-modern-workplace': <>
    <path fill="none" d="M62 60H104M174 46L208 34M174 74L212 86" />
    <At x={42} y={60} s={1.35}><Office /></At><At x={234} y={32}><House /></At><At x={234} y={89}><Mobile /></At>
    <At x={140} y={60}><Hexagon r={44} /></At><At x={136} y={57}><Sheet /></At>
    <At x={155} y={76}><path fill="none" d="M-6 -4V-9a6 6 0 0 1 12 0V-4" /><rect className="pic-solid" x="-10" y="-4" width="20" height="15" rx="2" /></At>
  </>,
  'kommunikation': <>
    <path fill="none" d="M86 62H124M124 24V98M124 24H154M124 62H154M124 98H154" />
    <path fill="none" className="pic-accent-line" d="M10 34A44 44 0 0 1 24 18M90 34A44 44 0 0 0 76 18" />
    <At x={50} y={62}><Phone /></At>
    <At x={176} y={24} s={.82}><Office /></At><At x={176} y={62} s={.8}><House /></At><At x={176} y={99} s={.82}><Mobile /></At>
    <text x="200" y="28">Büro</text><text x="200" y="66">Zuhause</text><text x="200" y="103">Unterwegs</text>
  </>,
  'websites-software': <>
    <rect x="18" y="16" width="132" height="88" rx="4" /><path className="pic-accent" d="M18 34V20a4 4 0 0 1 4 -4H146a4 4 0 0 1 4 4V34z" /><path fill="none" d="M28 25H28.1M36 25H36.1M44 25H44.1" />
    <At x={52} y={68}><Hexagon r={22} /></At><path fill="none" d="M88 54H136M88 66H136M88 78H112" />
    <Arrow from={164} to={196} y={50} /><Arrow from={196} to={164} y={70} />
    <At x={234} y={60} s={1.45}><Gear /></At>
  </>,
  'datensicherung': <>
    <Arrow from={92} to={188} y={40} /><Arrow from={188} to={92} y={66} /><path fill="none" strokeDasharray="2 6" d="M140 14V96" />
    <At x={54} y={52}><Drum /></At><At x={226} y={52}><Drum accent /></At><At x={252} y={28}><Check /></At>
    <Label x={54}>Original</Label><Label x={226}>Sicherung</Label>
  </>,
  'it-infrastruktur': <>
    <path fill="none" d="M14 42H50M74 42H112" strokeDasharray="5 5" /><path fill="none" d="M55 35L69 49M69 35L55 49" />
    <path fill="none" className="pic-accent-line" d="M14 82H112" /><path fill="none" d="M172 54L200 42M172 72L214 86" />
    <text x="14" y="28">Leitung 1</text><text x="14" y="102">Leitung 2</text>
    <path fill="none" d="M124 44V22M160 44V22" /><rect className="pic-accent" x="112" y="44" width="60" height="42" rx="4" /><path fill="none" d="M124 73H124.1M134 73H134.1M144 73H160" />
    <At x={234} y={34} s={.95}><Screen><Check /></Screen></At><At x={234} y={92} s={.95}><Mobile /></At>
  </>,
  'ki-automatisierung': <>
    <Arrow from={76} to={98} y={50} /><Arrow from={182} to={204} y={50} />
    <At x={50} y={44}><Sheet /></At><At x={42} y={52}><Sheet /></At>
    <At x={140} y={50}><Hexagon r={38} /></At><text className="pic-ki" x="140" y="59" textAnchor="middle">KI</text>
    <At x={232} y={49}><Sheet /></At><At x={250} y={70}><Check /></At>
    <Label x={46}>Aufgabe</Label><Label x={232}>Ihre Freigabe</Label>
  </>
};

export default function ServicePicture({ slug }) {
  return pictures[slug] ? <svg className="service-picture" viewBox="0 0 280 120" aria-hidden="true" focusable="false">{pictures[slug]}</svg> : null;
}

// Small neutral symbols for lists. No manufacturer logos: those need approval first.
const symbols = {
  shield: <Shield />, phone: <At x={0} y={-2} s={.85}><Phone /></At>, router: <Router />, drum: <Drum accent />, gear: <At x={0} y={0} s={1.4}><Gear /></At>,
  screen: <Screen><Check /></Screen>, sheet: <Sheet />, ki: <><Hexagon r={29} /><text className="pic-ki" y="8" textAnchor="middle">KI</text></>,
  steps: <><path d="M-26 26V8H-9V-8H9V-24H26V26z" /><path className="pic-accent" d="M9 -24H26V26H9z" /></>,
  call: <path className="pic-solid" d="M-24 -20l10 -6 10 14 -7 7q5 12 16 17l7 -7 14 10 -6 10q-6 4 -16 -1Q-20 11 -26 -8q-1 -8 2 -12z" />,
  mail: <At x={0} y={0} s={1.3}><Envelope /></At>,
  pin: <><path d="M0 28C-14 10 -20 2 -20 -8a20 20 0 0 1 40 0C20 2 14 10 0 28z" /><circle className="pic-accent" cy="-8" r="7" /></>
};
export function Symbol({ name }) {
  return <svg className="symbol" viewBox="-34 -34 68 68" aria-hidden="true" focusable="false">{symbols[name]}</svg>;
}

// Which symbol stands for which page (path without leading slash).
const pageSymbols = {
  'cloud-modern-workplace': 'sheet', datensicherung: 'drum', 'it-sicherheit': 'shield', 'it-infrastruktur': 'router', 'it-betreuung': 'screen',
  kommunikation: 'phone', 'it-consulting': 'steps', 'websites-software': 'gear', 'ki-automatisierung': 'ki',
  'microsoft-365': 'sheet', hornetsecurity: 'shield', placetel: 'phone', ninjaone: 'screen', unifi: 'router',
  'microsoft-365-sicherheitscheck': 'shield', 'ki-potenzialanalyse': 'ki', 'backup-wiederherstellungscheck': 'drum', 'netzwerk-wlan-analyse': 'router', 'it-strategiecheck': 'steps'
};
export const symbolFor = slug => pageSymbols[slug];
