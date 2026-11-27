import { profile } from "@/data/profile";
import { Sheet } from "@/components/pad/sheet";
import { joinItems } from "@/lib/text/join-items";

/** Experience as dated notebook entries, each signed off at the foot. */
export function ExperienceSheet() {
  return (
    <Sheet id="experience" title="Experience">
      <ol className="entries">
        {profile.experiences.map((entry) => (
          <li key={entry.id} id={`experience-${entry.id}`} className="entry">
            <p className="entry__date label">{entry.period}</p>
            <div className="entry__body">
              <h3 className="entry__title">{entry.title}</h3>
              <p className="entry__org">
                {entry.organization}
                {entry.location ? ` · ${entry.location}` : ""}
              </p>
              <p className="entry__statement">{entry.statement}</p>
              <p className="entry__text">{entry.description}</p>
              <p className="materials-line materials-line--entry">
                <span className="materials-line__key">Focus</span>
                <span>{joinItems(entry.disciplines)}</span>
              </p>
            </div>
            {entry.result ? (
              <p className="entry__result">
                <span className="answer-box answer-box--large">{entry.result.value}</span>
                <span className="entry__result-label">
                  {entry.result.label.toLowerCase()}
                  <br />
                  {entry.result.detail}
                </span>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
