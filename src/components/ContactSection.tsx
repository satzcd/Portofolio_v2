import { motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import { MagneticText } from './MagneticText';
import { ScrollRevealHeading } from './ScrollRevealHeading';
import { SocialIcon } from './SocialIcon';

interface ContactSectionProps {
  t: TranslationContent['contact'];
}

export function ContactSection({ t }: ContactSectionProps) {
  return (
    <section id="contact">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-lg bg-dark-surface-container-low/35 border border-dark-outline-variant/30 p-5 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
        >
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-dark-primary">{t.kicker}</span>
            <ScrollRevealHeading
              as="h2"
              text={t.headline}
              className="font-headline text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance"
            />
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
              {t.subtitle}
            </p>
            <div className="pt-2">
              <a
                href="mailto:satria.armanda@dev.id"
                data-magnetic
                data-gravity
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-primary-container hover:text-dark-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span>{t.cta}</span>
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            {t.channels.map((channel, idx) => (
              <motion.a
                key={channel.id}
                href={channel.href}
                data-magnetic
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } }}
                className="p-4 sm:p-5 rounded-lg bg-dark-surface-container/40 border border-dark-outline-variant/30 flex items-center justify-between gap-3 sm:gap-4 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container/70 hover:border-dark-primary/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    data-gravity
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-dark-surface-container-high/60 border border-dark-outline-variant/30 text-dark-primary shrink-0"
                  >
                    <SocialIcon id={channel.id} className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-body text-title-md text-dark-on-surface">
                      <MagneticText text={channel.label} strength={0.22} />
                    </h3>
                    <p className="font-mono text-mono-sm text-dark-on-surface-variant truncate">
                      {channel.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
