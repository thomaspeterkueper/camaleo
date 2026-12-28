import { serviceDiagrams } from './service-diagrams';

function ConnectionDiagram({ diagram }) {
  return (
    <div className="diagram-connection">
      {diagram.groups.map((group, index) => (
        <div className="diagram-column" key={group.title}>
          <div className={index === 1 ? 'diagram-node diagram-core' : 'diagram-node'}>
            <h3>{group.title}</h3>
            <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          {index < diagram.links.length && <div className="diagram-link"><span>{diagram.links[index]}</span><span className="diagram-arrow" aria-hidden="true" /></div>}
        </div>
      ))}
    </div>
  );
}

function LayerDiagram({ diagram }) {
  return <div className="diagram-layers">{diagram.layers.map(([title, detail]) =>
    <div className="diagram-layer" key={title}><h3>{title}</h3><p>{detail}</p></div>
  )}</div>;
}

function CycleDiagram({ diagram }) {
  return <div className="diagram-cycle">
    {diagram.nodes.map(([title, detail], index) =>
      <div className={`diagram-node cycle-node cycle-node-${index + 1}`} key={title}><h3>{title}</h3><p>{detail}</p></div>
    )}
    <span className="cycle-arrow cycle-right" aria-hidden="true">→</span>
    <span className="cycle-arrow cycle-down" aria-hidden="true">↓</span>
    <span className="cycle-arrow cycle-left" aria-hidden="true">←</span>
    <span className="cycle-arrow cycle-up" aria-hidden="true">↑</span>
    <div className="cycle-center">{diagram.center}</div>
  </div>;
}

function CriteriaDiagram({ diagram }) {
  return <div className="diagram-criteria">
    <div className="criteria-inputs">{diagram.nodes.map(([title, detail]) =>
      <div className="diagram-node" key={title}><h3>{title}</h3><p>{detail}</p></div>
    )}</div>
    <div className="criteria-join" aria-hidden="true">↓</div>
    <div className="criteria-result diagram-node diagram-core"><h3>{diagram.center}</h3></div>
  </div>;
}

function BranchDiagram({ diagram }) {
  return <div className="diagram-branch">
    <div className="diagram-node branch-root"><h3>{diagram.upstream.title}</h3><p>{diagram.upstream.detail}</p></div>
    <div className="branch-trunk" aria-hidden="true" />
    <div className="diagram-node diagram-core branch-hub"><h3>{diagram.hub.title}</h3><p>{diagram.hub.detail}</p></div>
    <div className="branch-junction" aria-hidden="true" />
    <div className="branch-leaves">{diagram.branches.map(([title, detail]) =>
      <div className="diagram-node branch-leaf" key={title}><h3>{title}</h3><p>{detail}</p></div>
    )}</div>
  </div>;
}

const layouts = { branch: BranchDiagram, connection: ConnectionDiagram, layers: LayerDiagram, cycle: CycleDiagram, criteria: CriteriaDiagram };

export default function ServiceDiagram({ entry }) {
  const diagram = serviceDiagrams[entry.slug];
  if (!diagram) return null;
  const Layout = layouts[diagram.type];
  return <section className={`wrap section service-diagram workflow-${entry.claim ?? 'technology'}`} aria-labelledby="diagram-title">
    <h2 id="diagram-title">{diagram.title}</h2>
    <figure className="diagram-figure">
      <Layout diagram={diagram} />
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  </section>;
}
