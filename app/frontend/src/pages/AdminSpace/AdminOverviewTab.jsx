import cardStyles from '../MemberSpace/MemberCard.module.css';
import { AdminAnalyticsRow } from './AdminAnalyticsRow';
import { AdminDailyWordEditor } from './AdminDailyWordEditor';
import { AdminHeroBanner } from './AdminHeroBanner';
import { AdminIdentityCard } from './AdminIdentityCard';
import { AdminRecentLists } from './AdminRecentLists';
import { AdminStatsCards } from './AdminStatsCards';

export function AdminOverviewTab({ adminUser, data, onSelectTab, onUpdateDailyWord }) {
  return (
    <div className={cardStyles.dashboardStack}>
      <AdminHeroBanner data={data} onSelectTab={onSelectTab} />

      <section className={cardStyles.hubCard}>
        <div className={cardStyles.hubTopGrid}>
          <AdminIdentityCard
            adminUser={adminUser}
            stats={data?.stats}
            onSelectTab={onSelectTab}
          />
          <AdminStatsCards stats={data?.stats} onSelectTab={onSelectTab} />
        </div>

        <AdminDailyWordEditor dailyWord={data?.dailyWord} onSave={onUpdateDailyWord} />

        <hr className={cardStyles.hubDivider} />

        <AdminAnalyticsRow data={data} onSelectTab={onSelectTab} />

        <hr className={cardStyles.hubDivider} />

        <AdminRecentLists data={data} onSelectTab={onSelectTab} />
      </section>
    </div>
  );
}
