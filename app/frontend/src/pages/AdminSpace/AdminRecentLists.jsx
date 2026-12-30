import { useTranslation } from 'react-i18next';
import { MemberAvatar } from '../MemberSpace/MemberAvatar';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import styles from './AdminOverview.module.css';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminRecentLists({ data, onSelectTab }) {
  const { t } = useTranslation();
  const recentMembers = (data?.members || []).slice(0, 4);
  const recentDonations = (data?.donations || []).slice(0, 4);
  const recentMessages = (data?.messages || []).slice(0, 5);
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};

  return (
    <div className={styles.recentStack}>
      <div className={styles.recentMessagesBlock}>
        <div className={styles.colHeader}>
          <h3 className={styles.colTitle}>{t('adminSpace.overview.recentMessagesTitle')}</h3>
          <button type="button" className={tabStyles.linkBtn} onClick={() => onSelectTab('messages')}>
            {t('adminSpace.overview.viewAll')}
          </button>
        </div>
        {recentMessages.length === 0 ? (
          <p className={styles.empty}>{t('adminSpace.overview.noMessages')}</p>
        ) : (
          <div className={styles.list}>
            {recentMessages.map((msg) => {
              const isAnswered = msg.status === 'answered';
              return (
                <button key={msg.id} type="button" className={styles.rowBtn} onClick={() => onSelectTab('messages')}>
                  <span className={styles.donIcon}>
                    <AdminSpaceIcon name="messages" size={16} />
                  </span>
                  <div className={styles.rowInfo}>
                    <strong>
                      {msg.name}
                      {msg.memberRole ? ` · ${roleNames[msg.memberRole] || msg.memberRole}` : ''}
                    </strong>
                    <p>{msg.message}</p>
                  </div>
                  <div className={styles.rowRight}>
                    <span className={isAnswered ? styles.statusDotOk : styles.statusDotWait}>
                      {isAnswered ? t('adminSpace.messages.filterAnswered') : t('adminSpace.messages.filterPending')}
                    </span>
                    <span className={styles.rowMeta}>{String(msg.createdAt || '').slice(0, 16)}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className={styles.analyticsGrid}>
        <div className={styles.analyticsCol}>
          <div className={styles.colHeader}>
            <h3 className={styles.colTitle}>{t('adminSpace.overview.recentMembersTitle')}</h3>
            <button type="button" className={tabStyles.linkBtn} onClick={() => onSelectTab('members')}>
              {t('adminSpace.overview.viewAll')}
            </button>
          </div>
          {recentMembers.length === 0 ? (
            <p className={styles.empty}>{t('adminSpace.overview.noMembers')}</p>
          ) : (
            <div className={styles.list}>
              {recentMembers.map((m) => (
                <button key={m.id} type="button" className={styles.rowBtn} onClick={() => onSelectTab('members')}>
                  <MemberAvatar user={m} size="sm" />
                  <div className={styles.rowInfo}>
                    <strong>{m.fullName}</strong>
                    <p>{m.email}</p>
                  </div>
                  <span className={m.isAdmin ? adminStyles.badgeAdmin : adminStyles.badgeMember}>
                    {m.isAdmin ? t('adminSpace.badge') : roleNames[m.role] || m.role}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.analyticsCol}>
          <div className={styles.colHeader}>
            <h3 className={styles.colTitle}>{t('adminSpace.overview.recentDonationsTitle')}</h3>
            <button type="button" className={tabStyles.linkBtn} onClick={() => onSelectTab('donations')}>
              {t('adminSpace.overview.viewAll')}
            </button>
          </div>
          {recentDonations.length === 0 ? (
            <p className={styles.empty}>{t('adminSpace.overview.noDonations')}</p>
          ) : (
            <div className={styles.list}>
              {recentDonations.map((d) => {
                const confirmed = d.status === 'verified' || d.status === 'paid';
                const statusText =
                  d.status === 'paid'
                    ? t('adminSpace.donations.statusPaid')
                    : d.status === 'verified'
                      ? t('adminSpace.donations.statusVerified')
                      : t('adminSpace.donations.statusRegistered');
                return (
                  <button key={d.id} type="button" className={styles.rowBtn} onClick={() => onSelectTab('donations')}>
                    <span className={styles.donIcon}>
                      <AdminSpaceIcon name="donations" size={16} />
                    </span>
                    <div className={styles.rowInfo}>
                      <strong>{d.donorName}</strong>
                      <p>{d.reference} · {String(d.createdAt || '').slice(0, 10)}</p>
                    </div>
                    <div className={styles.rowRight}>
                      <span className={styles.amount}>{Number(d.amount).toLocaleString()} {d.currency}</span>
                      <span className={confirmed ? styles.statusDotOk : styles.statusDotWait}>
                        {statusText}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
