import type { Project } from "@/data/projects";
import { joinItems } from "@/lib/text/join-items";

interface WorkedProblemProps {
  readonly project: Project;
  readonly compact?: boolean;
}

/** Given / Find / Solution / Limits / Result, set the way an engineering pad sets them. */
export function WorkedProblem({ project, compact = false }: WorkedProblemProps) {
  return (
    <dl className={`worked${compact ? " worked--compact" : ""}`}>
      <div className="worked__row">
        <dt className="worked__key">Given</dt>
        <dd>{project.given}</dd>
      </div>
      <div className="worked__row">
        <dt className="worked__key">Find</dt>
        <dd>{project.find}</dd>
      </div>
      <div className="worked__row">
        <dt className="worked__key">Solution</dt>
        <dd>
          <ol className="worked__steps">
            {project.solution.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </dd>
      </div>
      <div className="worked__row">
        <dt className="worked__key">Limits</dt>
        <dd className="worked__limits">{project.limits}</dd>
      </div>
      <div className="worked__row">
        <dt className="worked__key">Result</dt>
        <dd className="worked__result">
          {project.metric ? (
            <span className="answer-box answer-box--metric">
              <strong>{project.metric.value}</strong> {project.metric.context}
            </span>
          ) : null}
          <span className="answer-box">{project.result}</span>
        </dd>
      </div>
    </dl>
  );
}

/** The parts list for one problem, set as a single ruled line. */
export function TagList({ tags, label }: { readonly tags: readonly string[]; readonly label: string }) {
  return (
    <p className="materials-line">
      <span className="materials-line__key">Materials</span>
      <span className="visually-hidden">{label}: </span>
      <span>{joinItems(tags)}</span>
    </p>
  );
}
