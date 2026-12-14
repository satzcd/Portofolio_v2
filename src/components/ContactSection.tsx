import { ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/portfolio';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-dark-outline-variant bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-16 md:py-24">
        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-dark-primary">COLLABORATION</span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              Let’s build reliable software together.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
              Available for backend engineering roles, API integration contracts, and full-stack
              web product collaborations.
            </p>
            <div className="pt-2">
              <a
                href="mailto:satria.armanda@dev.id"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-primary-container hover:text-dark-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span>Start a Conversation</span>
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="p-5 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between gap-4 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-high hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-body text-title-md text-dark-on-surface">{channel.label}</h3>
                  <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                    {channel.value}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
