export function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            © 2026 Satria Armanda Lubis
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="mailto:satria.armanda@dev.id"
            className="font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            Email
          </a>
          <a
            href="https://github.com/satriaarmanda"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            GitHub
          </a>
          <a
            href="https://wa.me/6281200000000"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
