import { ArrowDownToLine, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { publicHref } from "@/data/links";
import { Sheet } from "@/components/pad/sheet";
import { MotionToggle } from "@/components/pad/motion-toggle";

interface ContactRow {
  readonly label: string;
  readonly href: string;
  readonly text: string;
  readonly external: boolean;
}

function contactRows(): readonly ContactRow[] {
  const { email, linkedin, github, resume } = profile.socials;
  const rows: (ContactRow | null)[] = [
    email ? { label: "Email", href: `mailto:${email}`, text: email, external: false } : null,
    publicHref(linkedin)
      ? { label: "LinkedIn", href: publicHref(linkedin) as string, text: "linkedin.com/in/yubozhao-ai", external: true }
      : null,
    publicHref(github)
      ? { label: "GitHub", href: publicHref(github) as string, text: "github.com/YuboZhao2008", external: true }
      : null,
    publicHref(resume, true)
      ? { label: "Résumé", href: publicHref(resume, true) as string, text: "resume.pdf", external: true }
      : null,
  ];
  return rows.filter((row): row is ContactRow => row !== null);
}

export function ContactSheet() {
  const email = profile.socials.email;
  const resume = publicHref(profile.socials.resume, true);
  const year = new Date().getFullYear();

  return (
    <Sheet id="contact" title="Sign-off">
      <div className="signoff">
        <div className="signoff__lead">
          <p className="signoff__line">Have a problem worth working?</p>
          <p className="signoff__sub">
            I&apos;m looking for software engineering and AI / ML co-op roles. Email is the
            fastest way to reach me.
          </p>
          <div className="hero__actions">
            {email ? (
              <a className="btn btn--primary" href={`mailto:${email}`}>
                <Mail size={18} aria-hidden="true" /> Email me
              </a>
            ) : null}
            {resume ? (
              <a className="btn" href={resume} target="_blank" rel="noopener noreferrer">
                <ArrowDownToLine size={18} aria-hidden="true" /> Résumé
              </a>
            ) : null}
          </div>
        </div>
        <dl className="title-block title-block--contact">
          {contactRows().map((row) => (
            <div key={row.label}>
              <dt className="label">{row.label}</dt>
              <dd>
                <a
                  href={row.href}
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {row.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <dl className="witness">
        <div>
          <dt className="label">Prepared by</dt>
          <dd className="witness__sig">Yubo Zhao</dd>
        </div>
        <div>
          <dt className="label">Revision</dt>
          <dd>November 2026</dd>
        </div>
        <div>
          <dt className="label">Next step</dt>
          <dd>
            {resume ? (
              <a href={resume} target="_blank" rel="noopener noreferrer">
                Résumé
              </a>
            ) : null}
            {resume && email ? "\u00a0· " : null}
            {email ? <a href={`mailto:${email}`}>Email</a> : null}
          </dd>
        </div>
      </dl>
      <footer className="colophon">
        <span>© {year} Yubo Zhao</span>
        <span>Drawn on a 5 mm grid</span>
        <MotionToggle />
      </footer>
    </Sheet>
  );
}
