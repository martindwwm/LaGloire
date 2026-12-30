import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import cardStyles from '../MemberSpace/MemberCard.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminStatsCards({ stats, onSelectTab }) {
  const { t } = useTranslation();

  const items = [
    {
      icon: 'members',
      value: stats?.memberCount || 0,
      label: t('adminSpace.stats.members'),
      hint: t('adminSpace.stats.adminsHint', { count: stats?.adminCount || 1 }),
      tab: 'members',
    },
    {
      icon: 'donations',
      value: stats?.donationCount || 0,
      label: t('adminSpace.stats.donations'),
      hint: t('adminSpace.stats.donationsHint'),
      tab: 'donations',
    },
    {
      icon: 'messages',
      value: stats?.messageCount || 0,
      label: t('adminSpace.stats.messages'),
      hint: t('adminSpace.stats.pendingHint', { count: stats?.pendingMessageCount || 0 }),
      tab: 'messages',
    },
    {
      icon: 'newsletter',
      value: stats?.subscriberCount || 0,
      label: t('adminSpace.stats.subscribers'),
      hint: t('adminSpace.stats.subscribersHint'),
      tab: 'newsletter',
    },
  ];

  return (
    <div className={cardStyles.statsGrid}>
      {items.map((item) => (
        <motion.button
          key={item.tab}
          type="button"
          className={cardStyles.statBox}
          whileHover={{ y: -3 }}
          onClick={() => onSelectTab(item.tab)}
        >
          <div className={cardStyles.statHeader}>
            <span className={cardStyles.statIconWrap}>
              <AdminSpaceIcon name={item.icon} size={18} />
            </span>
            <span className={cardStyles.statArrow}>
              <AdminSpaceIcon name="arrowRight" size={15} />
            </span>
          </div>
          <div>
            <strong className={cardStyles.statNumber}>{item.value}</strong>
            <span className={cardStyles.statLabel}>{item.label}</span>
            <span className={cardStyles.statHint}>{item.hint}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
