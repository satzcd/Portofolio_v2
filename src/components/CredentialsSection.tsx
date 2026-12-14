import { motion } from 'motion/react';
import { BadgeCheck, GraduationCap, Users } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import { ScrollRevealHeading } from './ScrollRevealHeading';

interface CredentialsSectionProps {
  t: TranslationContent['credentials'];
}

export function CredentialsSection({ t }: CredentialsSectionProps) {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 flex flex-col gap-10"
    >
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm text-dark-primary">{t.kicker}</span>
        <ScrollRevealHeading
          as="h2"
          text={t.title}
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Education */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
          className="h-full p-6 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 flex flex-col gap-4 transition-colors duration-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
        >
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-dark-primary">{t.educationLabel}</span>
            <GraduationCap className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-2">
            <h3 className="font-body text-title-lg text-dark-on-surface">{t.educationTitle}</h3>
            <p className="font-body text-label-lg text-dark-on-surface-variant">
              {t.educationInstitution}
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty pt-1">
              {t.educationDesc}
            </p>
          </div>
        </motion.article>

        {/* Organizational Experience */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
          className="h-full p-6 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 flex flex-col gap-4 transition-colors duration-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
        >
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-dark-primary">{t.orgLabel}</span>
            <Users className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
          </header>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h3 className="font-body text-title-lg text-dark-on-surface">{t.orgTitle}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {t.orgDesc}
              </p>
            </div>
          </div>
        </motion.article>

        {/* Certifications & Training */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
          className="h-full p-6 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 flex flex-col gap-4 transition-colors duration-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
        >
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-dark-primary">{t.certLabel}</span>
            <BadgeCheck className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
          </header>
          <ul className="flex flex-col gap-3">
            {t.certifications.map((cert, index) => (
              <li
                key={cert.title}
                className={`flex flex-col gap-0.5 ${
                  index < t.certifications.length - 1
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
        </motion.article>
      </div>
    </section>
  );
}
