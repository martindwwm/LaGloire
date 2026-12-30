import { useTranslation } from 'react-i18next';
import { MemberAvatar } from '../MemberSpace/MemberAvatar';
import cardStyles from '../MemberSpace/MemberCard.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminIdentityCard({ adminUser, stats, onSelectTab }) {
  const { t } = useTranslation();
  const totalMsg = stats?.messageCount || 0;
  const pendingMsg = stats?.pendingMessageCount || 0;
  const answeredPct = totalMsg > 0 ? Math.round(((totalMsg - pendingMsg) / totalMsg) * 100) : 100;

  return (
    <div className={cardStyles.memberCard}>
      <div>
        <div className={cardStyles.cardTop}>
          <span className={cardStyles.ministryLabel}>
            <AdminSpaceIcon name="admin" size={14} />
            {t('adminSpace.overview.adminCardMinistry')}
          </span>
          <span className={cardStyles.statusPill}>
            <AdminSpaceIcon name="verified" size={13} />
            {t('adminSpace.overview.adminCardPill')}
          </span>
        </div>

        <div className={cardStyles.cardIdentity}>
          <MemberAvatar user={adminUser} size="lg" />
          <div>
            <h2 className={cardStyles.memberName}>{adminUser?.fullName}</h2>
            <p className={cardStyles.memberEmail}>{adminUser?.email}</p>
          </div>
        </div>

        <div className={cardStyles.cardMetaGrid}>
          <div>
            <span className={cardStyles.metaLabel}>{t('adminSpace.overview.adminCardScopeLabel')}</span>
            <strong className={cardStyles.metaValue}>{t('adminSpace.overview.adminCardScopeValue')}</strong>
          </div>
          <div>
            <span className={cardStyles.metaLabel}>{t('adminSpace.overview.adminCardHealthLabel')}</span>
            <strong className={cardStyles.metaValue}>{answeredPct}%</strong>
          </div>
        </div>
      </div>

      <div className={cardStyles.cardFooterRow}>
        <p className={cardStyles.cardVerse}>{t('adminSpace.overview.adminCardFooter')}</p>
        <button type="button" className={cardStyles.cardPrintBtn} onClick={() => onSelectTab('messages')}>
          <AdminSpaceIcon name="messages" size={13} />
          <span>{t('adminSpace.tabs.messages')}</span>
        </button>
      </div>
    </div>
  );
}
