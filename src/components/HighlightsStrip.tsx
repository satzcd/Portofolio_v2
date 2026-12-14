import { Cpu, Database, Workflow } from 'lucide-react';
import { HIGHLIGHTS, HighlightItem } from '../data/portfolio';

function renderHighlightIcon(icon: HighlightItem['icon']) {
  switch (icon) {
    case 'api':
      return <Workflow className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'storage':
      return <Database className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
    case 'deployed_code':
      return <Cpu className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />;
  }
}

export function HighlightsStrip() {
  return (
    <section className="border-y border-dark-outline-variant bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.title}
              className="h-full p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-3"
            >
              <header className="flex items-center justify-between gap-3">
                <h2 className="font-body text-title-lg text-dark-on-surface">{item.title}</h2>
                {renderHighlightIcon(item.icon)}
              </header>
              <div>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
