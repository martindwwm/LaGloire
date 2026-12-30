import { useTranslation } from 'react-i18next';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import adminStyles from './AdminSpace.module.css';

/** Historique des dernières campagnes newsletter diffusées par l'administration. */
export function AdminNewsletterHistory({ campaigns = [] }) {
  const { t } = useTranslation();

  if (campaigns.length === 0) return null;

  return (
    <section className={tabStyles.panelCard}>
      <h3 className={tabStyles.panelTitle}>{t('adminSpace.newsletter.historyTitle')}</h3>
      <div className={tabStyles.messageList}>
        {campaigns.slice(0, 6).map((c) => (
          <article key={c.id} className={tabStyles.messageItem}>
            <div className={tabStyles.messageHeader}>
              <div>
                <strong>{c.subject}</strong> ·{' '}
                <span className={tabStyles.messageDate}>
                  {c.sentBy} · {String(c.sentAt || '').slice(0, 16)}
                </span>
              </div>
              <span className={adminStyles.badgeVerified}>
                {t('adminSpace.newsletter.sentCountBadge', { count: c.sentCount })}
              </span>
            </div>
            <p className={tabStyles.messageBody}>{c.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
