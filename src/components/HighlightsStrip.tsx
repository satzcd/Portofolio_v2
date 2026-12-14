import { motion } from 'motion/react';
import { Cpu, Database, Workflow } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';

interface HighlightsStripProps {
  items: TranslationContent['highlights'];
}

function renderHighlightIcon(icon: TranslationContent['highlights'][number]['icon']) {
  switch (icon) {
    case 'api':
      return <Workflow className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'storage':
      return <Database className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'deployed_code':
      return <Cpu className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
  }
}

export function HighlightsStrip({ items }: HighlightsStripProps) {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {items.map((item, idx) => (
            <motion.article
              key={item.icon}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
              className="h-full p-6 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 flex flex-col gap-3 transition-colors duration-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
            >
              <header className="flex items-center justify-between gap-3">
                <h2 className="font-body text-title-lg heading-gradient">{item.title}</h2>
                {renderHighlightIcon(item.icon)}
              </header>
              <div>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
