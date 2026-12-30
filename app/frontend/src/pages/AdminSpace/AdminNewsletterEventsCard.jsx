import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/** Affiche dans l'onglet Newsletter les événements marqués pour la lettre spirituelle. */
export function AdminNewsletterEventsCard({
  events = [],
  highlightedEventId = null,
  activeSubscribersCount = 0,
  onBroadcastEvent,
}) {
  const { t } = useTranslation();
  const newsletterEvents = events.filter((ev) => ev.includeInNewsletter);

  if (newsletterEvents.length === 0) return null;

  const handleSendEventEmail = (ev) => {
    const lines = [
      `Date : ${ev.eventDate}`,
      `Lieu : ${ev.location}`,
      '',
      ev.description,
    ];
    if (ev.linkUrl) {
      lines.push('', `Lien : ${ev.linkUrl}`);
    }
    onBroadcastEvent?.({
      subject: `Événement : ${ev.title}`,
      message: lines.join('\n'),
    });
  };

  return (
    <section className={tabStyles.panelCard}>
      <h3 className={tabStyles.panelTitle}>{t('adminSpace.newsletter.eventsSectionTitle')}</h3>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.newsletter.eventsSectionSubtitle')}</p>

      <div className={tabStyles.messageList}>
        {newsletterEvents.map((ev) => {
          const isHighlighted = highlightedEventId === ev.id;
          return (
            <article
              key={ev.id}
              className={cx(tabStyles.messageItem, isHighlighted && tabStyles.highlightedCard)}
            >
              {isHighlighted && (
                <span
                  className={tabStyles.newFocusCornerDot}
                  title={t('adminSpace.notifications.newRequestBadge')}
                  aria-label={t('adminSpace.notifications.newRequestBadge')}
                />
              )}
              <div className={tabStyles.messageHeader}>
                <div className={tabStyles.metaInlineRow}>
                  <strong>{ev.title}</strong>
                  <span className={tabStyles.messageDate}>
                    · {ev.eventDate} · {ev.location}
                  </span>
                </div>
                <div className={tabStyles.messageActions}>
                  <span className={ev.newsletterSent ? adminStyles.badgeVerified : adminStyles.badgePending}>
                    {ev.newsletterSent
                      ? t('adminSpace.events.newsletterSentBadge')
                      : t('adminSpace.events.inNewsletterBadge')}
                  </span>
                  {!ev.newsletterSent && activeSubscribersCount > 0 && (
                    <button
                      type="button"
                      className={adminStyles.actionBtn}
                      onClick={() => handleSendEventEmail(ev)}
                    >
                      <AdminSpaceIcon name="newsletter" size={14} />
                      <span>{t('adminSpace.newsletter.sendEventNowBtn')}</span>
                    </button>
                  )}
                </div>
              </div>
              <p className={tabStyles.messageBody}>{ev.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
