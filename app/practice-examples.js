import { practiceExamples } from './practice-example-data';

export default function PracticeExamples({ slug, tone }) {
  const examples = practiceExamples[slug];
  if (!examples?.length) return null;
  return <section className={`practice-examples claim-tone-${tone}`} aria-labelledby="practice-title"><div className="wrap section">
    <h2 id="practice-title">Beispiele aus dem Unternehmensalltag</h2>
    <p className="practice-intro">Illustrative Szenarien mit angenommenen Unternehmensgrößen, keine Kundenreferenzen.</p>
    <div className={`practice-grid${examples.length === 1 ? ' practice-single' : ''}`}>
      {examples.map(([title, size, situation, approach]) => <article className="practice-card" key={title}>
        <p className="practice-size">{size}</p>
        <h3>{title}</h3>
        <p>{situation}</p>
        <div className="practice-approach"><strong>Möglicher Ansatz</strong><p>{approach}</p></div>
      </article>)}
    </div>
  </div></section>;
}
