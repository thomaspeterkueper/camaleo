import { serviceWorkflows } from './service-workflows';

export default function ServiceWorkflow({ area }) {
  const workflow = serviceWorkflows[area.slug];
  if (!workflow) return null;
  return (
    <section className={`wrap section service-workflow workflow-${area.claim}`} aria-labelledby="workflow-title">
      <h2 id="workflow-title">{workflow.title}</h2>
      <ol className="workflow-list">
        {workflow.steps.map(([title, description], index) => (
          <li className="workflow-step" key={title}>
            <span className="workflow-marker" aria-hidden="true">{index + 1}</span>
            <div className="workflow-content">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="workflow-result"><strong>Ergebnis:</strong> {workflow.result}</p>
    </section>
  );
}
