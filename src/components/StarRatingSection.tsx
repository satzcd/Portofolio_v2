import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star } from 'lucide-react';
import {
  RATING_NOTE_MAX_LENGTH,
  RatingSummaryData,
  fetchVisitorRating,
  getFirebaseUpgradeLink,
  getOrCreateVisitorId,
  submitVisitorRating,
} from '../firebase';
import { TranslationContent } from '../i18n/translations';
import { ScrollRevealHeading } from './ScrollRevealHeading';

interface StarRatingSectionProps {
  t: TranslationContent['rating'];
  summary: RatingSummaryData;
  loadingSummary: boolean;
  quotaExceeded: boolean;
  onSummaryChange: (nextSummary: RatingSummaryData) => void;
}

export function StarRatingSection({
  t,
  summary,
  loadingSummary,
  quotaExceeded,
  onSummaryChange,
}: StarRatingSectionProps) {
  const [hasExistingRating, setHasExistingRating] = useState(false);

  const [selectedStars, setSelectedStars] = useState<number>(5);
  const [hoveredStars, setHoveredStars] = useState<number | null>(null);
  const [note, setNote] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
    showUpgradeLink?: boolean;
  } | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  useEffect(() => {
    if (quotaExceeded) {
      setFeedback({
        type: 'error',
        message: t.quotaErrorPrefix,
        showUpgradeLink: true,
      });
    }
  }, [quotaExceeded, t.quotaErrorPrefix]);

  useEffect(() => {
    let active = true;
    const visitorId = getOrCreateVisitorId();

    fetchVisitorRating(visitorId)
      .then((visitorRating) => {
        if (!active) return;
        if (visitorRating) {
          setHasExistingRating(true);
          setSelectedStars(visitorRating.stars);
          setNote(visitorRating.note);
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('Quota exceeded')) {
          setFeedback({
            type: 'error',
            message: t.quotaErrorPrefix,
            showUpgradeLink: true,
          });
          return;
        }
        setFatalError(error instanceof Error ? error : new Error(msg));
      });

    return () => {
      active = false;
    };
  }, [t.quotaErrorPrefix]);

  const averageScore =
    summary.totalVotes > 0 ? summary.totalStars / summary.totalVotes : 0;
  const activeDisplayStars = hoveredStars ?? selectedStars;

  const starBuckets: { star: 5 | 4 | 3 | 2 | 1; count: number }[] = [
    { star: 5, count: summary.star5 },
    { star: 4, count: summary.star4 },
    { star: 3, count: summary.star3 },
    { star: 2, count: summary.star2 },
    { star: 1, count: summary.star1 },
  ];

  async function handleSubmitRating() {
    if (submitting || selectedStars < 1 || selectedStars > 5) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const result = await submitVisitorRating(selectedStars, note);
      onSummaryChange(result.summary);
      setHasExistingRating(true);
      setNote(result.userRating.note);
      setFeedback({
        type: 'success',
        message: result.isUpdate ? t.updatedSuccess : t.savedSuccess,
      });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('Quota exceeded')) {
        setFeedback({
          type: 'error',
          message: t.quotaErrorPrefix,
          showUpgradeLink: true,
        });
      } else if (msg.includes('Missing or insufficient permissions')) {
        setFatalError(error instanceof Error ? error : new Error(msg));
      } else {
        setFeedback({ type: 'error', message: t.genericError });
      }
    } finally {
      setSubmitting(false);
    }
  }

  const voteLabel =
    summary.totalVotes === 1 ? t.totalVotesSingular : t.totalVotesPlural;
  const starUnitLabel =
    summary.totalStars === 1 ? t.totalStarsSingular : t.totalStarsPlural;

  return (
    <section id="rating" aria-labelledby="rating-heading">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-16">
        <div className="flex flex-col gap-3 mb-8">
          <span className="font-mono text-mono-sm text-dark-primary">{t.kicker}</span>
          <ScrollRevealHeading
            as="h2"
            id="rating-heading"
            text={t.headline}
            className="font-headline text-headline-lg md:text-display-lg-mobile text-dark-on-surface"
          />
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Aggregate rating summary card */}
          <motion.article
            data-gravity
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-lg bg-dark-surface-container-low/35 border border-dark-outline-variant/30 p-6 md:p-8 flex flex-col justify-between gap-6 backdrop-blur-sm"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-dark-primary uppercase">
                {t.averageLabel}
              </span>
              {loadingSummary ? (
                <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                  {t.loadingStats}
                </p>
              ) : (
                <>
                  <div className="flex items-end gap-4">
                    <span className="font-headline text-display-lg text-dark-on-surface tabular-nums leading-none">
                      {averageScore.toFixed(1)}
                    </span>
                    <div className="flex flex-col gap-1 pb-1">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${averageScore.toFixed(1)} ${t.outOf}`}
                      >
                        {[1, 2, 3, 4, 5].map((starValue) => {
                          const filled = averageScore >= starValue - 0.35;
                          return (
                            <Star
                              key={starValue}
                              className={`w-4 h-4 ${
                                filled
                                  ? 'text-dark-tertiary fill-dark-tertiary'
                                  : 'text-dark-outline-variant/60'
                              }`}
                              aria-hidden="true"
                            />
                          );
                        })}
                      </div>
                      <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                        {summary.totalVotes} {voteLabel} · {t.outOf}
                      </span>
                    </div>
                  </div>

                  {/* Total Stars Earned & Voters summary tiles */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-md bg-dark-surface-container/55 border border-dark-outline-variant/35 px-3.5 py-2.5 flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] text-dark-on-surface-variant uppercase tracking-wide">
                        {t.totalStarsEarnedLabel}
                      </span>
                      <span className="font-headline text-title-lg text-dark-tertiary tabular-nums inline-flex items-center gap-1.5">
                        <Star
                          className="w-4 h-4 text-dark-tertiary fill-dark-tertiary shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {summary.totalStars} {starUnitLabel}
                        </span>
                      </span>
                    </div>
                    <div className="rounded-md bg-dark-surface-container/55 border border-dark-outline-variant/35 px-3.5 py-2.5 flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] text-dark-on-surface-variant uppercase tracking-wide">
                        {t.totalVotersLabel}
                      </span>
                      <span className="font-headline text-title-lg text-dark-primary tabular-nums">
                        {summary.totalVotes} {voteLabel}
                      </span>
                    </div>
                  </div>
                </>
              )}
              {!loadingSummary && summary.totalVotes === 0 && (
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {t.noRatingsYet}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              {starBuckets.map(({ star, count }) => {
                const percent =
                  summary.totalVotes > 0
                    ? Math.round((count / summary.totalVotes) * 100)
                    : 0;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant w-8 shrink-0 tabular-nums flex items-center gap-1">
                      {star}
                      <Star
                        className="w-3.5 h-3.5 text-dark-tertiary fill-dark-tertiary"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-dark-surface-container/60 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-dark-primary transition-[width] duration-500 ease-out"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant w-9 text-right tabular-nums shrink-0">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.article>

          {/* Interactive visitor star submission card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-lg bg-dark-surface-container-low/35 border border-dark-outline-variant/30 p-6 md:p-8 flex flex-col justify-between gap-6 backdrop-blur-sm"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-body text-title-lg text-dark-on-surface">
                  {t.yourRatingTitle}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                  {t.yourRatingSubtitle}
                </p>
              </div>

              {/* Interactive star row */}
              <div className="flex flex-col gap-2">
                <div
                  className="grid grid-cols-5 sm:inline-flex items-center gap-2"
                  role="radiogroup"
                  aria-label={t.selectPrompt}
                  onMouseLeave={() => setHoveredStars(null)}
                >
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const isFilled = starValue <= activeDisplayStars;
                    const isSelected = starValue === selectedStars;
                    return (
                      <motion.button
                        key={starValue}
                        type="button"
                        role="radio"
                        data-magnetic
                        data-gravity
                        aria-checked={isSelected}
                        aria-label={t.starDescriptions[starValue - 1]}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onMouseEnter={() => setHoveredStars(starValue)}
                        onFocus={() => setHoveredStars(starValue)}
                        onBlur={() => setHoveredStars(null)}
                        onClick={() => {
                          setSelectedStars(starValue);
                          setFeedback(null);
                        }}
                        className={`h-12 w-full sm:w-12 px-2 sm:px-3 rounded-lg border flex items-center justify-center transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                          isFilled
                            ? 'bg-dark-surface-container/70 border-dark-tertiary/55 text-dark-tertiary'
                            : 'bg-dark-surface-container/35 border-dark-outline-variant/30 text-dark-on-surface-variant hover:border-dark-outline-variant/60'
                        }`}
                      >
                        <Star
                          className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-150 ${
                            isFilled ? 'fill-dark-tertiary text-dark-tertiary' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-mono-sm text-dark-tertiary">
                    {activeDisplayStars >= 1 && activeDisplayStars <= 5
                      ? t.starDescriptions[activeDisplayStars - 1]
                      : t.selectPrompt}
                  </span>
                  {hasExistingRating && (
                    <span className="font-mono text-mono-sm text-dark-primary">
                      ({t.existingNotePrefix} {selectedStars}/5)
                    </span>
                  )}
                </div>
              </div>

              {/* Optional short appreciation note */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="visitor-rating-note"
                    className="font-mono text-mono-sm text-dark-on-surface-variant"
                  >
                    {t.noteLabel}
                  </label>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                    {note.length}/{RATING_NOTE_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  id="visitor-rating-note"
                  rows={2}
                  maxLength={RATING_NOTE_MAX_LENGTH}
                  value={note}
                  onChange={(e) => setNote(e.target.value.slice(0, RATING_NOTE_MAX_LENGTH))}
                  placeholder={t.notePlaceholder}
                  className="w-full rounded-lg bg-dark-surface-container/45 border border-dark-outline-variant/35 px-4 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant/60 resize-none focus:outline-none focus:border-dark-primary/65"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-magnetic
                  data-gravity
                  disabled={submitting}
                  onClick={handleSubmitRating}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-dark-primary-container hover:text-dark-on-primary-container disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>
                    {submitting
                      ? t.submitting
                      : hasExistingRating
                        ? t.updateButton
                        : t.submitButton}
                  </span>
                </button>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`rounded-md px-4 py-2.5 border font-body text-body-md flex flex-wrap items-center gap-2 ${
                    feedback.type === 'success'
                      ? 'bg-dark-primary/10 border-dark-primary/40 text-dark-primary'
                      : 'bg-dark-tertiary/10 border-dark-tertiary/40 text-dark-tertiary'
                  }`}
                >
                  {feedback.type === 'success' && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback.message}</span>
                  {feedback.showUpgradeLink && (
                    <a
                      href={getFirebaseUpgradeLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-mono text-mono-sm"
                    >
                      {t.quotaUpgradeLabel}
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
