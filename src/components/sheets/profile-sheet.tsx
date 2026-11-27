import { profile } from "@/data/profile";
import { Sheet } from "@/components/pad/sheet";

export function ProfileSheet() {
  return (
    <Sheet id="profile" title="Profile">
      <div className="profile">
        <div className="profile__text">
          <p className="profile__lead">{profile.about}</p>
          <p>{profile.philosophy}</p>
        </div>
        <dl className="title-block">
          <div>
            <dt className="label">Degree</dt>
            <dd>{profile.education.degree}</dd>
          </div>
          <div>
            <dt className="label">University</dt>
            <dd>{profile.university}</dd>
          </div>
          <div>
            <dt className="label">Term</dt>
            <dd>{profile.education.status}</dd>
          </div>
          <div>
            <dt className="label">Class of</dt>
            <dd>{profile.education.graduation}</dd>
          </div>
          <div>
            <dt className="label">Based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt className="label">Seeking</dt>
            <dd>{profile.opportunity.targetRoles.join(" · ")} co-op</dd>
          </div>
        </dl>
      </div>
    </Sheet>
  );
}
