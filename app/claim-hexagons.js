// The three hexagons and the ring of the CAMALEO logo, used as entry to the services.
const W = 290;
const side = W / Math.sqrt(3);
const cells = [
  { id: 'menschen', claim: 'people', name: 'Menschen', x: 145, y: 440, lines: ['Schutz', 'Betreuung', 'Beratung'], top: -46 },
  { id: 'medien', claim: 'media', name: 'Medien', x: 300, y: 172, lines: ['Zusammenarbeit', 'Telefon', 'Website'], top: -62 },
  { id: 'computer', claim: 'computer', name: 'Computer', x: 455, y: 440, lines: ['Datensicherung', 'Netzwerk', 'KI'], top: -46 }
];
const points = ({ x, y }) => [[0, -side], [W / 2, -side / 2], [W / 2, side / 2], [0, side], [-W / 2, side / 2], [-W / 2, -side / 2]]
  .map(([dx, dy]) => `${(x + dx).toFixed(1)},${(y + dy).toFixed(1)}`).join(' ');

export default function ClaimHexagons() {
  return <svg className="hexagons" viewBox="0 0 600 612" role="group" aria-label="Leistungen nach Menschen, Medien und Computer">
    <path className="hex-ring" d="M100 262 A200 27 0 0 1 500 262" aria-hidden="true" />
    {cells.map(c => <a key={c.id} href={'#' + c.id} className={`hex hex-${c.claim}`} aria-label={`${c.name}: ${c.lines.join(', ')}`}>
      <polygon points={points(c)} />
      <text x={c.x} y={c.y + c.top} textAnchor="middle">
        <tspan className="hex-name">{c.name}</tspan>
        {c.lines.map((l, i) => <tspan key={l} x={c.x} dy={i ? 32 : 44}>{l}</tspan>)}
      </text>
    </a>)}
    <path className="hex-ring" d="M100 262 A200 27 0 0 0 500 262" aria-hidden="true" />
  </svg>;
}
