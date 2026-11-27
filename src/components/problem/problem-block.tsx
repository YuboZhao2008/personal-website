import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { StatusStamp } from "@/components/pad/stamp";
import { TagList, WorkedProblem } from "./worked-problem";

interface ProblemBlockProps {
  readonly project: Project;
  readonly figure?: ReactNode;
  readonly figureCaption?: string;
}

/** A featured problem: header strip, worked solution, and an interactive figure. */
export function ProblemBlock({ project, figure, figureCaption }: ProblemBlockProps) {
  const headingId = `problem-${project.number}-heading`;
  return (
    <article
      id={`problem-${project.number}`}
      className="problem"
      aria-labelledby={headingId}
      data-project={project.id}
    >
      <header className="problem__head">
        <span className="problem__no" aria-hidden="true">
          {project.number}
        </span>
        <div className="problem__titles">
          <h3 id={headingId} className="problem__title">
            <span className="visually-hidden">Problem {project.number}: </span>
            {project.title}
          </h3>
          <p className="problem__category">{project.category}</p>
        </div>
        <StatusStamp status={project.status} />
      </header>
      <div className="problem__body">
        <div className="problem__text">
          <WorkedProblem project={project} />
          <TagList tags={project.tags} label={`${project.title} materials`} />
        </div>
        {figure ? (
          <figure className="problem__figure">
            {figure}
            <figcaption className="problem__caption">
              <span className="problem__fig-no">Fig. {project.number}</span> {figureCaption}
            </figcaption>
          </figure>
        ) : null}
      </div>
    </article>
  );
}

/** An appendix problem: same worked form, smaller, no figure. */
export function AppendixCard({ project }: { readonly project: Project }) {
  const headingId = `problem-${project.number}-heading`;
  return (
    <article
      id={`problem-${project.number}`}
      className="appendix-card"
      aria-labelledby={headingId}
      data-project={project.id}
    >
      <header className="appendix-card__head">
        <span className="problem__no problem__no--small" aria-hidden="true">
          {project.number}
        </span>
        <div className="problem__titles">
          <h3 id={headingId} className="appendix-card__title">
            <span className="visually-hidden">Problem {project.number}: </span>
            {project.title}
          </h3>
          <p className="problem__category">{project.category}</p>
        </div>
        <StatusStamp status={project.status} />
      </header>
      <WorkedProblem project={project} compact />
      <TagList tags={project.tags} label={`${project.title} materials`} />
    </article>
  );
}
