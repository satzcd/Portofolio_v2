import { BadgeCheck, GraduationCap, Users } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export function CredentialsSection() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 md:px-12 py-16 md:py-24 flex flex-col gap-10"
    >
      <div className="flex flex-col gap-2 border-b border-dark-outline-variant pb-6">
        <span className="font-mono text-mono-sm text-dark-primary">BACKGROUND &amp; CREDENTIALS</span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
          Education, Experience &amp; Training
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Education */}
        <article className="h-full p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-dark-primary">EDUCATION</span>
            <GraduationCap className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-2">
            <h3 className="font-body text-title-lg text-dark-on-surface">
              D3 Information Systems
            </h3>
            <p className="font-body text-label-lg text-dark-on-surface-variant">
              Politeknik Negeri Padang
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty pt-1">
              Applied vocational degree focused on software engineering, relational database
              systems, web application architecture, and enterprise information systems.
            </p>
          </div>
        </article>

        {/* Organizational Experience */}
        <article className="h-full p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-dark-primary">
              ORGANIZATIONAL EXPERIENCE
            </span>
            <Users className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h3 className="font-body text-title-lg text-dark-on-surface">
                Information Technology Student Association
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Collaborated on internal web platforms, organized peer coding sessions on Git and
                backend fundamentals, and supported campus technical events.
              </p>
            </div>
          </div>
        </article>

        {/* Certifications & Training */}
        <article className="h-full p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-dark-primary">
              CERTIFICATIONS &amp; TRAINING
            </span>
            <BadgeCheck className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
          </header>
          <ul className="flex flex-col gap-3">
            {CERTIFICATIONS.map((cert, index) => (
              <li
                key={cert.title}
                className={`flex flex-col gap-0.5 ${
                  index < CERTIFICATIONS.length - 1
                    ? 'pb-3 border-b border-dark-outline-variant'
                    : ''
                }`}
              >
                <span className="font-body text-title-md text-dark-on-surface">{cert.title}</span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  {cert.stack}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
