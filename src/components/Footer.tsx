import { TranslationContent } from '../i18n/translations';
import { SocialIcon } from './SocialIcon';

interface FooterProps {
  t: TranslationContent['footer'];
}

export function Footer({ t }: FooterProps) {
  return (
    <footer>
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">{t.copyright}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-6">
          <a
            href="mailto:satria.armanda@dev.id"
            className="inline-flex items-center gap-2 py-1.5 font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            <SocialIcon id="email" className="w-4 h-4" />
            <span>{t.email}</span>
          </a>
          <a
            href="https://github.com/satriaarmanda"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-1.5 font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            <SocialIcon id="github" className="w-4 h-4" />
            <span>{t.github}</span>
          </a>
          <a
            href="https://wa.me/6281200000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-1.5 font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            <SocialIcon id="whatsapp" className="w-4 h-4" />
            <span>{t.whatsapp}</span>
          </a>
          <a
            href="https://instagram.com/satriaarmanda"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-1.5 font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            <SocialIcon id="instagram" className="w-4 h-4" />
            <span>{t.instagram}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
