import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Store, ShieldCheck, Boxes, Truck } from 'lucide-react';
import { ECOMMERCE_ORDERS, OrderRecord } from '../data/portfolio';
import { TranslationContent } from '../i18n/translations';
import { ScrollRevealHeading } from './ScrollRevealHeading';

interface CaseStudiesProps {
  t: TranslationContent['caseStudies'];
}

export function CaseStudies({ t }: CaseStudiesProps) {
  const [showEcommerceArch, setShowEcommerceArch] = useState(false);
  const [showKedaiArch, setShowKedaiArch] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);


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

      {/* Case Study 2: Kedai Ummi Multi-Service Backend */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
        className="p-4 sm:p-6 md:p-8 rounded-lg bg-dark-surface-container-low/40 border border-dark-outline-variant/30 transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-low/65 hover:border-dark-primary/40"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-md bg-dark-surface-container-lowest/65 border border-dark-outline-variant/30 overflow-hidden">
              <div className="px-4 py-3 bg-dark-surface-container/50 border-b border-dark-outline-variant/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Store className="w-4 h-4 text-dark-primary shrink-0" aria-hidden="true" />
                  <span className="font-body text-label-lg text-dark-on-surface truncate">Kedai Ummi · Service Overview</span>
                </div>
                <span className="font-mono text-mono-sm text-dark-primary whitespace-nowrap">3 SERVICES</span>
              </div>
              <div className="p-4 md:p-5 flex flex-col gap-3">
                <div className="rounded border border-dark-primary/40 bg-dark-surface-container p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Boxes className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-mono text-mono-sm text-dark-on-surface">Nginx API Gateway</span>
                      <span className="font-body text-label-md text-dark-on-surface-variant">Single entry point · :8080</span>
                    </div>
                  </div>
                  <span className="font-mono text-mono-sm text-dark-primary">GATEWAY</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded border border-dark-outline-variant bg-dark-surface-container p-3 flex flex-col gap-2">
                    <ShieldCheck className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                    <span className="font-mono text-mono-sm text-dark-on-surface">Auth Service</span>
                    <span className="font-body text-label-md text-dark-on-surface-variant">JWT · Profile · Address</span>
                    <span className="font-mono text-mono-sm text-dark-primary">PostgreSQL</span>
                  </div>
                  <div className="rounded border border-dark-outline-variant bg-dark-surface-container p-3 flex flex-col gap-2">
                    <Store className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                    <span className="font-mono text-mono-sm text-dark-on-surface">Catalog Service</span>
                    <span className="font-body text-label-md text-dark-on-surface-variant">Products · Variants · Categories</span>
                    <span className="font-mono text-mono-sm text-dark-primary">PostgreSQL</span>
                  </div>
                  <div className="rounded border border-dark-outline-variant bg-dark-surface-container p-3 flex flex-col gap-2">
                    <Truck className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                    <span className="font-mono text-mono-sm text-dark-on-surface">Order Service</span>
                    <span className="font-body text-label-md text-dark-on-surface-variant">Checkout · Delivery · Reports</span>
                    <span className="font-mono text-mono-sm text-dark-primary">PostgreSQL</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-3 py-2 rounded bg-dark-surface-container border border-dark-outline-variant">
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant">Flutter Client</span>
                  <span className="font-mono text-mono-sm text-dark-primary">Docker Compose · HTTP APIs</span>
                </div>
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
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">{t.study2.description}</p>
            <ul className="flex flex-col gap-2 font-body text-body-md text-dark-on-surface">
              {t.study2.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-dark-primary mt-1 shrink-0" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              {['Flutter', 'Node.js', 'Express.js', 'PostgreSQL', 'Nginx', 'Docker Compose'].map((tech) => (
                <span key={tech} role="status" className="inline-flex items-center px-3 py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface">
                  <span className="font-mono text-mono-sm">{tech}</span>
                </span>
              ))}
            </div>
            <footer className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={showKedaiArch}
                onClick={() => setShowKedaiArch((prev) => !prev)}
                className="inline-flex items-center gap-2 font-body text-label-lg text-dark-primary transition-transform duration-state-change ease-state-change hover:translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-sm"
              >
                <span>{showKedaiArch ? t.study2.hideLabel : t.study2.inspectLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </footer>
            {showKedaiArch && (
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
