import { motion } from 'motion/react';
import { ArrowLeftRight, Database, Layers, Network, Server, Terminal } from 'lucide-react';
import { TECH_STACK_ITEMS } from '../data/portfolio';
import { TranslationContent } from '../i18n/translations';
import { ScrollRevealHeading } from './ScrollRevealHeading';

interface SkillsAndCapabilitiesProps {
  t: TranslationContent['skills'];
}

function renderCapabilityIcon(icon: TranslationContent['skills']['capabilities'][number]['icon']) {
  switch (icon) {
    case 'dns':
      return <Server className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'sync_alt':
      return <ArrowLeftRight className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'hub':
      return <Network className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'database':
      return <Database className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
  }
}

export function SkillsAndCapabilities({ t }: SkillsAndCapabilitiesProps) {
  const stackCategories = [
    { key: 'backend', label: t.categories.backend, items: TECH_STACK_ITEMS.backend },
    { key: 'frontend', label: t.categories.frontend, items: TECH_STACK_ITEMS.frontend },
    { key: 'databases', label: t.categories.databases, items: TECH_STACK_ITEMS.databases },
    { key: 'devops', label: t.categories.devops, items: TECH_STACK_ITEMS.devops },
  ];

  return (
    <section id="skills">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 flex flex-col gap-16">
        {/* 5. Technology Stack */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-dark-primary">{t.inventoryKicker}</span>
            <ScrollRevealHeading
              as="h2"
              text={t.inventoryTitle}
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {stackCategories.map((category, idx) => (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
                className="h-full p-6 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 flex flex-col gap-4 transition-colors duration-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
              >
                <span className="font-mono text-mono-sm text-dark-primary">{category.label}</span>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      role="status"
                      className="inline-flex items-center px-3 py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface"
                    >
                      <span className="font-mono text-mono-sm">{item}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6. Core Capabilities */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-dark-primary">{t.focusKicker}</span>
            <ScrollRevealHeading
              as="h2"
              text={t.focusTitle}
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {t.capabilities.map((cap, idx) => (
              <motion.article
                key={cap.icon}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
                className="h-full p-6 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 flex flex-col gap-3 transition-colors duration-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
              >
                <header className="flex items-center justify-between gap-3">
                  <h3 className="font-body text-title-lg text-dark-on-surface">{cap.title}</h3>
                  {renderCapabilityIcon(cap.icon)}
                </header>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {cap.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
