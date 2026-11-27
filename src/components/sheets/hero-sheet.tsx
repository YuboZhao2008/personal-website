import { ArrowDown, ArrowDownToLine, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { publicHref } from "@/data/links";
import { GateRun } from "@/components/figures/gate-run";

export function HeroSheet() {
  const resume = publicHref(profile.socials.resume, true);
  const email = profile.socials.email;
  const github = publicHref(profile.socials.github);
  const linkedin = publicHref(profile.socials.linkedin);

  return (
    <section id="home" className="hero container" aria-labelledby="hero-heading">
      <div className="hero__intro">
        <h1 id="hero-heading" className="hero__name">
          Yubo Zhao
        </h1>
        <p className="hero__thesis">
          I build software and ML systems that prove their own work before anyone has to
          trust it.
        </p>
        <div className="hero__actions">
          {resume ? (
            <a className="btn btn--primary" href={resume} target="_blank" rel="noopener noreferrer">
              <ArrowDownToLine size={18} aria-hidden="true" /> Résumé
            </a>
          ) : null}
          {email ? (
            <a className="btn" href={`mailto:${email}`}>
              <Mail size={18} aria-hidden="true" /> Email
            </a>
          ) : null}
          <span className="hero__links">
            {github ? (
              <a className="hero__link" href={github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            ) : null}
            {linkedin ? (
              <a className="hero__link" href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            ) : null}
          </span>
        </div>
        <dl className="hero__facts">
          <div>
            <dt className="label">Program</dt>
            <dd>
              {profile.education.degree}, {profile.university} · {profile.education.status} ·
              Class of {profile.education.graduation}
            </dd>
          </div>
          <div>
            <dt className="label">Subject</dt>
            <dd>Verification tooling, ML systems and computer vision</dd>
          </div>
          <div>
            <dt className="label">Seeking</dt>
            <dd>{profile.opportunity.targetRoles.join(" and ")} co-op roles</dd>
          </div>
          <div>
            <dt className="label">Record</dt>
            <dd>
              IOAI 2025 · Team Canada. Hawk (Team 19836) · finalist alliance, 2024 FTC World Championship.
            </dd>
          </div>
        </dl>
      </div>

      <figure className="hero__problem" aria-labelledby="hero-problem-caption">
        <figcaption id="hero-problem-caption" className="hero__problem-head">
          <span className="hero__problem-no">Problem 1</span>
          <span className="hero__problem-title">Regression gate · sample run</span>
          <a className="hero__problem-link label" href="#problem-1">
            Worked solution <ArrowDown size={12} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </figcaption>
        <GateRun />
      </figure>
    </section>
  );
}
