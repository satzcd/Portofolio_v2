import { ArrowLeftRight, Database, Layers, Network, Server, Terminal } from 'lucide-react';
import { CAPABILITIES, CapabilityItem, TECH_STACK } from '../data/portfolio';

function renderCapabilityIcon(icon: CapabilityItem['icon']) {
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

export function SkillsAndCapabilities() {
  return (
    <section
      id="skills"
      className="border-t border-dark-outline-variant bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-16 md:py-24 flex flex-col gap-16">
        {/* 5. Technology Stack */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-dark-primary">TECHNICAL INVENTORY</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Technology Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {TECH_STACK.map((category) => (
              <div
                key={category.label}
                className="h-full p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4"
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
              </div>
            ))}
          </div>
        </div>

        {/* 6. Core Capabilities */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-dark-primary">ENGINEERING FOCUS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Core Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.title}
                className="h-full p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-3"
              >
                <header className="flex items-center justify-between gap-3">
                  <h3 className="font-body text-title-lg text-dark-on-surface">{cap.title}</h3>
                  {renderCapabilityIcon(cap.icon)}
                </header>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  {cap.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
