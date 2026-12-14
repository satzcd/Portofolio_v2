import { MouseEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';

interface NavbarProps {
  t: TranslationContent['nav'];
  lang: Language;
  languageLabel: string;
  onChangeLang: (lang: Language) => void;
  onScrollTo: (target: string) => void;
}

export function Navbar({ t, lang, languageLabel, onChangeLang, onScrollTo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.work, href: '#work' },
    { label: t.about, href: '#about' },
    { label: t.skills, href: '#skills' },
    { label: t.contact, href: '#contact' },
  ];

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    onScrollTo(href);
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto">
        <div
          className={`pointer-events-auto h-14 px-3.5 sm:px-5 rounded-full backdrop-blur-xl border flex items-center justify-between gap-2 sm:gap-6 transition-all duration-state-change ease-state-change ${
            scrolled
              ? 'bg-dark-surface-container/85 border-dark-outline-variant/85 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
              : 'bg-dark-surface-container/60 border-dark-outline-variant/60 shadow-[0_8px_28px_rgba(0,0,0,0.28)]'
          }`}
        >
          <a
            href="#top"
            data-magnetic
            data-gravity
            onClick={(e) => handleAnchorClick(e, '#top')}
            className="inline-flex items-center gap-2.5 min-w-0 shrink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded-full"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-mono text-mono-sm text-dark-primary shrink-0">
              SAL
            </span>
            <span className="hidden min-[380px]:inline font-body text-title-md text-dark-on-surface truncate max-w-[125px] sm:max-w-[190px] lg:max-w-none">
              Satria Armanda Lubis
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-magnetic
                data-gravity
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="font-body text-label-lg text-dark-on-surface-variant whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:text-dark-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              data-magnetic
              data-gravity
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-surface-container-high/80 border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:border-dark-primary hover:text-dark-primary"
            >
              <span className="w-2 h-2 rounded-full bg-dark-primary" aria-hidden="true" />
              <span>{t.availableForRoles}</span>
            </a>

            {/* EN / ID Language Switcher in Capsule Corner */}
            <div
              role="group"
              aria-label={languageLabel}
              className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-dark-surface-container-lowest/80 border border-dark-outline-variant shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                  lang === 'en'
                    ? 'bg-dark-primary text-dark-on-primary font-medium'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('id')}
                aria-pressed={lang === 'id'}
                className={`px-2.5 py-1 rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                  lang === 'id'
                    ? 'bg-dark-primary text-dark-on-primary font-medium'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              aria-label={t.toggleMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container-high/80 text-dark-on-surface border border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto md:hidden mt-2 rounded-2xl border border-dark-outline-variant/80 bg-dark-surface-container/90 backdrop-blur-xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="px-3.5 min-h-[44px] flex items-center rounded-xl font-body text-label-lg text-dark-on-surface hover:bg-dark-surface-container-high hover:text-dark-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => handleAnchorClick(e, '#contact')}
                  className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface"
                >
                  <span className="w-2 h-2 rounded-full bg-dark-primary" aria-hidden="true" />
                  <span>{t.availableForRoles}</span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
