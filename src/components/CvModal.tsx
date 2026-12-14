import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationContent['cvModal'];
}

export function CvModal({ isOpen, onClose, t }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadDossier = () => {
    const cvContent = [
      'SATRIA ARMANDA LUBIS',
      t.subtitle,
      '======================================================',
      '',
      t.educationHeading.toUpperCase(),
      t.educationValue,
      '',
      t.stackHeading.toUpperCase(),
      'PHP, Laravel, Node.js, Express.js, Python, Flask, React, JavaScript,',
      'MySQL, PostgreSQL, MongoDB, Docker Compose, Git',
      '',
      t.contactHeading.toUpperCase(),
      'Email: satria.armanda@dev.id',
      'GitHub: github.com/satriaarmanda',
      'WhatsApp: +62 812-0000-0000',
      'Instagram: @satriaarmanda',
    ].join('\n');

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Satria_Armanda_Lubis_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/80 backdrop-blur-md p-4 flex items-center justify-center"
    >
      <div className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-5 sm:p-6 md:p-8 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div>
            <span className="font-mono text-mono-sm text-dark-primary">{t.kicker}</span>
            <h2 id="cv-modal-title" className="font-headline text-headline-md heading-gradient">
              Satria Armanda Lubis
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">{t.subtitle}</p>
          </div>
          <button
            type="button"
            aria-label={t.closeAria}
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4 font-body text-body-md text-dark-on-surface-variant">
          <div>
            <h3 className="font-body text-title-md text-dark-on-surface mb-1">
              {t.educationHeading}
            </h3>
            <p>{t.educationValue}</p>
          </div>
          <div>
            <h3 className="font-body text-title-md text-dark-on-surface mb-1">{t.stackHeading}</h3>
            <p>
              PHP, Laravel, Node.js, Express.js, Python, Flask, React, JavaScript, MySQL,
              PostgreSQL, MongoDB, Docker Compose, Git
            </p>
          </div>
          <div>
            <h3 className="font-body text-title-md text-dark-on-surface mb-1">
              {t.contactHeading}
            </h3>
            <p className="font-mono text-mono-sm text-dark-primary">
              satria.armanda@dev.id · github.com/satriaarmanda · @satriaarmanda
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:justify-end gap-3 pt-2 border-t border-dark-outline-variant">
          <button
            type="button"
            onClick={handleDownloadDossier}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-body text-label-lg hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
          >
            <Download className="w-4 h-4 text-dark-primary" aria-hidden="true" />
            <span>{t.saveSummary}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-state-change"
          >
            {t.closeDossier}
          </button>
        </div>
      </div>
    </div>
  );
}
