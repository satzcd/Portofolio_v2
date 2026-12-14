import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bookmark, CheckCircle2, Film, Search } from 'lucide-react';
import { CINEVAULT_MOVIES, ECOMMERCE_ORDERS, OrderRecord } from '../data/portfolio';
import { TranslationContent } from '../i18n/translations';
import { ScrollRevealHeading } from './ScrollRevealHeading';

interface CaseStudiesProps {
  t: TranslationContent['caseStudies'];
}

export function CaseStudies({ t }: CaseStudiesProps) {
  const [showEcommerceArch, setShowEcommerceArch] = useState(false);
  const [showMovieArch, setShowMovieArch] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  const [savedMovieIds, setSavedMovieIds] = useState<Record<string, boolean>>(() =>
    CINEVAULT_MOVIES.reduce<Record<string, boolean>>((acc, movie) => {
      acc[movie.id] = movie.defaultSaved;
      return acc;
    }, {}),
  );
  const [movieQuery, setMovieQuery] = useState('');

  const savedCount = useMemo(
    () => Object.values(savedMovieIds).filter(Boolean).length,
    [savedMovieIds],
  );

  const filteredMovies = useMemo(() => {
    const q = movieQuery.trim().toLowerCase();
    if (!q) return CINEVAULT_MOVIES;
    return CINEVAULT_MOVIES.filter(
      (movie) =>
        movie.title.toLowerCase().includes(q) ||
        movie.meta.toLowerCase().includes(q) ||
        movie.genre.toLowerCase().includes(q),
    );
  }, [movieQuery]);

  const toggleMovieSaved = (id: string) => {
    setSavedMovieIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="work"
      className="max-w-7xl mx-auto px-4 md:px-12 py-14 md:py-20 flex flex-col gap-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-dark-primary">{t.kicker}</span>
          <ScrollRevealHeading
            as="h2"
            text={t.title}
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface"
          />
        </div>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md text-pretty">
          {t.subtitle}
        </p>
      </div>

      {/* Case Study 1: Enterprise E-Commerce Platform */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
        className="p-4 sm:p-6 md:p-8 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-dark-primary">{t.study1.kicker}</span>
              <ScrollRevealHeading
                as="h3"
                text={t.study1.title}
                className="font-headline text-headline-md text-dark-on-surface"
              />
            </header>

            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {t.study1.description}
            </p>

            <ul className="flex flex-col gap-2 font-body text-body-md text-dark-on-surface">
              {t.study1.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-dark-primary mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {['Laravel', 'PostgreSQL', 'REST API', 'Docker Compose'].map((tech) => (
                <span
                  key={tech}
                  role="status"
                  className="inline-flex items-center px-3 py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface"
                >
                  <span className="font-mono text-mono-sm">{tech}</span>
                </span>
              ))}
            </div>

            <footer className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={showEcommerceArch}
                onClick={() => setShowEcommerceArch((prev) => !prev)}
                className="inline-flex items-center gap-2 font-body text-label-lg text-dark-primary transition-transform duration-state-change ease-state-change hover:translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-sm"
              >
                <span>{showEcommerceArch ? t.study1.hideLabel : t.study1.inspectLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </footer>

            {showEcommerceArch && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant"
              >
                {t.study1.topology}
              </motion.div>
            )}
          </div>

          {/* Software Dashboard Mockup: Enterprise E-Commerce Console */}
          <div className="lg:col-span-7">
            <div className="rounded-md bg-dark-surface-container-lowest/65 border border-dark-outline-variant/30 overflow-hidden">
              <div className="px-4 py-3 bg-dark-surface-container/50 border-b border-dark-outline-variant/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-dark-outline-variant shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-dark-outline-variant shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-dark-outline-variant shrink-0" />
                  <span className="ml-2 font-mono text-mono-sm text-dark-on-surface-variant truncate">
                    commerce-admin · /api/v1/orders
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-mono text-mono-sm whitespace-nowrap shrink-0">
                  200 OK
                </span>
              </div>

              <div className="p-4 md:p-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                        order-service
                      </span>
                      <span className="font-body text-label-md text-dark-on-surface">
                        Laravel 11
                      </span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-dark-primary shrink-0" />
                  </div>
                  <div className="p-3 rounded bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                        catalog-db
                      </span>
                      <span className="font-body text-label-md text-dark-on-surface">
                        PostgreSQL 16
                      </span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-dark-primary shrink-0" />
                  </div>
                  <div className="p-3 rounded bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                        webhook-worker
                      </span>
                      <span className="font-body text-label-md text-dark-on-surface">
                        {t.study1.queueActive}
                      </span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-dark-primary shrink-0" />
                  </div>
                </div>

                <div className="rounded border border-dark-outline-variant bg-dark-surface-container overflow-x-auto">
                  <table className="w-full min-w-[430px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-dark-outline-variant bg-dark-surface-container-high">
                        <th className="py-2.5 px-3 font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap">
                          {t.study1.tableHeaders.orderId}
                        </th>
                        <th className="py-2.5 px-3 font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap">
                          {t.study1.tableHeaders.channel}
                        </th>
                        <th className="py-2.5 px-3 font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap">
                          {t.study1.tableHeaders.state}
                        </th>
                        <th className="py-2.5 px-3 font-mono text-mono-sm text-dark-on-surface-variant text-right whitespace-nowrap">
                          {t.study1.tableHeaders.total}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-outline-variant">
                      {ECOMMERCE_ORDERS.map((order) => {
                        const isSelected = selectedOrder?.id === order.id;
                        const stateLabel = t.study1.states[order.stateKey];
                        return (
                          <tr
                            key={order.id}
                            onClick={() =>
                              setSelectedOrder((prev) => (prev?.id === order.id ? null : order))
                            }
                            className={`cursor-pointer transition-colors duration-state-change ${
                              isSelected
                                ? 'bg-dark-surface-container-high'
                                : 'hover:bg-dark-surface-container-high/50'
                            }`}
                          >
                            <td className="py-3 px-3 font-mono text-mono-sm text-dark-on-surface whitespace-nowrap">
                              {order.id}
                            </td>
                            <td className="py-3 px-3 font-body text-body-md text-dark-on-surface-variant whitespace-nowrap">
                              {order.channel}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              {order.stateKey === 'settled' && (
                                <span className="inline-flex px-2 py-0.5 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-mono text-mono-sm">
                                  {stateLabel}
                                </span>
                              )}
                              {order.stateKey === 'fulfilled' && (
                                <span className="inline-flex px-2 py-0.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-mono text-mono-sm">
                                  {stateLabel}
                                </span>
                              )}
                              {order.stateKey === 'awaitingSync' && (
                                <span className="inline-flex px-2 py-0.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-tertiary font-mono text-mono-sm">
                                  {stateLabel}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3 font-mono text-mono-sm text-dark-on-surface text-right tabular-nums whitespace-nowrap">
                              {order.total}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {selectedOrder && (
                  <div className="px-3.5 py-2.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm">
                    <span className="text-dark-primary">{selectedOrder.serviceEndpoint}</span>
                    <span className="text-dark-on-surface-variant tabular-nums">
                      {selectedOrder.id} · {selectedOrder.webhookLatency}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Case Study 2: Movie Explorer & Favorites Web App */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
        className="p-4 sm:p-6 md:p-8 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Software Application Mockup: Movie Explorer UI */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-md bg-dark-surface-container-lowest/65 border border-dark-outline-variant/30 overflow-hidden">
              <div className="px-4 py-3 bg-dark-surface-container/50 border-b border-dark-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
                  <span className="font-body text-label-lg text-dark-on-surface">
                    CineVault Explorer
                  </span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <label className="flex-1 sm:flex-initial px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant flex items-center gap-2 focus-within:border-dark-primary min-w-0">
                    <Search
                      className="w-3.5 h-3.5 text-dark-on-surface-variant shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={movieQuery}
                      onChange={(e) => setMovieQuery(e.target.value)}
                      placeholder={t.study2.searchPlaceholder}
                      aria-label={t.study2.searchAriaLabel}
                      className="w-full sm:w-32 bg-transparent border-0 p-0 font-mono text-mono-sm text-dark-on-surface placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-0 min-w-0"
                    />
                  </label>
                  <span
                    aria-label={`${savedCount} saved movies`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-dark-primary text-dark-on-primary font-mono text-mono-sm tabular-nums shrink-0"
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{savedCount}</span>
                  </span>
                </div>
              </div>

              <div className="p-4 md:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {filteredMovies.length > 0 ? (
                  filteredMovies.map((movie) => {
                    const isSaved = Boolean(savedMovieIds[movie.id]);
                    return (
                      <motion.div
                        key={movie.id}
                        whileHover={{ y: -3, transition: { duration: 0.16 } }}
                        className="rounded border border-dark-outline-variant bg-dark-surface-container p-3 flex flex-col justify-between gap-3"
                      >
                        <div className="h-24 rounded-sm bg-dark-surface-container-high border border-dark-outline-variant p-2.5 flex flex-col justify-between">
                          <span
                            className={`font-mono text-mono-sm ${
                              movie.id === 'meridian'
                                ? 'text-dark-on-surface-variant'
                                : 'text-dark-primary'
                            }`}
                          >
                            {movie.meta}
                          </span>
                          <span className="font-body text-title-md text-dark-on-surface">
                            {movie.title}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                            ★ {movie.rating}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleMovieSaved(movie.id)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded font-mono text-mono-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                              isSaved
                                ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                                : 'bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                            }`}
                          >
                            {isSaved ? t.study2.savedLabel : t.study2.saveLabel}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="sm:col-span-3 py-8 text-center flex flex-col items-center gap-2">
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                      {t.study2.emptyPrefix} &ldquo;{movieQuery}&rdquo;
                    </span>
                    <button
                      type="button"
                      onClick={() => setMovieQuery('')}
                      className="font-mono text-mono-sm text-dark-primary hover:underline"
                    >
                      {t.study2.resetQuery}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-5">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-dark-primary">{t.study2.kicker}</span>
              <ScrollRevealHeading
                as="h3"
                text={t.study2.title}
                className="font-headline text-headline-md text-dark-on-surface"
              />
            </header>

            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {t.study2.description}
            </p>

            <ul className="flex flex-col gap-2 font-body text-body-md text-dark-on-surface">
              {t.study2.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-dark-primary mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {['React', 'Node.js', 'Express.js', 'MongoDB'].map((tech) => (
                <span
                  key={tech}
                  role="status"
                  className="inline-flex items-center px-3 py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface"
                >
                  <span className="font-mono text-mono-sm">{tech}</span>
                </span>
              ))}
            </div>

            <footer className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={showMovieArch}
                onClick={() => setShowMovieArch((prev) => !prev)}
                className="inline-flex items-center gap-2 font-body text-label-lg text-dark-primary transition-transform duration-state-change ease-state-change hover:translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-sm"
              >
                <span>{showMovieArch ? t.study2.hideLabel : t.study2.inspectLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </footer>

            {showMovieArch && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant"
              >
                {t.study2.apiFlow}
              </motion.div>
            )}
          </div>
        </div>
      </motion.article>
    </section>
  );
}
