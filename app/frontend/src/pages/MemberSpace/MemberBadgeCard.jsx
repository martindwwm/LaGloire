import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MemberAvatar } from './MemberAvatar';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { printMemberCard } from './printMemberDocument';
import styles from './MemberCard.module.css';

export function MemberBadgeCard({ user, onSelectTab }) {
  const { t } = useTranslation();
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};
  const roleLabel = roleNames[user.role] || user.role;
  const formattedDate = user.createdAt ? user.createdAt.slice(0, 10) : '—';

  return (
    <motion.article
      className={styles.memberCard}
      aria-label={t('memberSpace.card.badgeTitle')}
      whileHover={{ y: -3 }}
    >
      <div className={styles.cardTop}>
        <span className={styles.ministryLabel}>
          <MemberSpaceIcon name="award" size={15} />
          {t('memberSpace.card.ministryName')}
        </span>
        <span className={styles.statusPill}>
          <MemberSpaceIcon name="verified" size={14} />
          {t('memberSpace.card.statusActive')}
        </span>
      </div>

      <div className={styles.cardIdentity}>
        <button
          type="button"
          className={styles.avatarBtnWrap}
          onClick={() => onSelectTab?.('profile')}
          title={t('memberSpace.profile.photoUploadBtn')}
        >
          <MemberAvatar user={user} size="lg" />
          <span className={styles.avatarEditBadge}>
            <MemberSpaceIcon name="camera" size={11} />
          </span>
        </button>
        <div>
          <h2 className={styles.memberName}>{user.fullName}</h2>
          <p className={styles.memberEmail}>{user.email}</p>
        </div>
      </div>

      <div className={styles.cardMetaGrid}>
        <div>
          <span className={styles.metaLabel}>{t('memberSpace.card.roleLabel')}</span>
          <strong className={styles.metaValue}>{roleLabel}</strong>
        </div>
        <div>
          <span className={styles.metaLabel}>{t('memberSpace.card.sinceLabel')}</span>
          <strong className={styles.metaValue}>{formattedDate}</strong>
        </div>
      </div>

      <div className={styles.cardFooterRow}>
        <p className={styles.cardVerse}>{t('memberSpace.card.verse')}</p>
        <button
          type="button"
          className={styles.cardPrintBtn}
          onClick={() => printMemberCard(user, roleLabel)}
        >
          <MemberSpaceIcon name="print" size={13} />
          <span>{t('memberSpace.card.printCardBtn')}</span>
        </button>
      </div>
    </motion.article>
  );
}
