// The three hexagons and the ring of the CAMALEO logo, used as entry to the services.
// Geometry and gradients follow the logo: light comes from where the hexagons meet, the
// ring is an open crescent across the red one. Colours are the logo's, mixed with 36 % white.
const gradients = [
  { claim: 'media', x: 300, y: 300, r: 300, stops: ['#fda084', '#f78172', '#ef5c5c'] },
  { claim: 'people', x: 262, y: 374, r: 262, stops: ['#fcebaa', '#fdd382', '#ffc66f'] },
  { claim: 'computer', x: 348, y: 386, r: 262, stops: ['#b7e6ff', '#a3d6ff', '#92c9fc'] }
];
const W = 290;
const side = W / Math.sqrt(3);
const cells = [
  { id: 'menschen', claim: 'people', name: 'Menschen', x: 145, y: 440, lines: ['Schutz', 'Betreuung', 'Beratung'], top: -28 },
  { id: 'medien', claim: 'media', name: 'Medien', x: 300, y: 172, lines: ['Zusammenarbeit', 'Telefon', 'Website'], top: -80 },
  { id: 'computer', claim: 'computer', name: 'Computer', x: 455, y: 440, lines: ['Datensicherung', 'Netzwerk', 'KI'], top: -28 }
];
const points = ({ x, y }) => [[0, -side], [W / 2, -side / 2], [W / 2, side / 2], [0, side], [-W / 2, side / 2], [-W / 2, -side / 2]]
  .map(([dx, dy]) => `${(x + dx).toFixed(1)},${(y + dy).toFixed(1)}`).join(' ');

export default function ClaimHexagons() {
  return <svg className="hexagons" viewBox="-30 0 660 612" role="group" aria-label="Leistungen nach Menschen, Medien und Computer">
    <defs>
      {gradients.map(g => <radialGradient key={g.claim} id={'hex-' + g.claim} gradientUnits="userSpaceOnUse" cx={g.x} cy={g.y} r={g.r}>
        {g.stops.map((color, i) => <stop key={color} offset={i / 2} stopColor={color} />)}
      </radialGradient>)}
      <linearGradient id="hex-ring" gradientUnits="userSpaceOnUse" x1="-26" x2="626" y1="0" y2="0">
        <stop offset="0" stopColor="#6f7c7c" /><stop offset=".27" stopColor="#a3b0ae" /><stop offset=".29" stopColor="#d3c6c1" /><stop offset=".5" stopColor="#efe6e1" /><stop offset=".71" stopColor="#d3c6c1" /><stop offset=".73" stopColor="#a3b0ae" /><stop offset="1" stopColor="#6f7c7c" />
      </linearGradient>
    </defs>
    {cells.map(c => <a key={c.id} href={'#' + c.id} className={`hex hex-${c.claim}`} aria-label={`${c.name}: ${c.lines.join(', ')}`}>
      <polygon points={points(c)} fill={`url(#hex-${c.claim})`} />
      <text x={c.x} y={c.y + c.top} textAnchor="middle">
        <tspan className="hex-name">{c.name}</tspan>
        {c.lines.map((l, i) => <tspan key={l} x={c.x} dy={i ? 29 : 36}>{l}</tspan>)}
      </text>
    </a>)}
    <path className="hex-ring" fill="url(#hex-ring)" d="M55 301 A326 55.7 0 1 1 545 301 A304.7 46.2 0 1 0 55 301Z" aria-hidden="true" />
  </svg>;
}
