import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthUser } from '../../hooks/useAuthUser';
import { PAGES, ROUTES } from '../../hooks/usePageRouter';
import styles from '../MemberSpace/MemberSpacePage.module.css';
import { AdminAccountTab } from './AdminAccountTab';
import { AdminDonationsTab } from './AdminDonationsTab';
import { AdminEventsTab } from './AdminEventsTab';
import { AdminMembersTab } from './AdminMembersTab';
import { AdminMessagesTab } from './AdminMessagesTab';
import { AdminNewsletterTab } from './AdminNewsletterTab';
import { AdminOverviewTab } from './AdminOverviewTab';
import { AdminSpaceHeader } from './AdminSpaceHeader';
import { AdminSpaceSidebar } from './AdminSpaceSidebar';
import { useAdminDashboard } from './useAdminDashboard';
import { useAdminNotifications } from './useAdminNotifications';

export function AdminSpacePage({ onBackHome }) {
  const { user, logout } = useAuthUser();
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(null);
  const isAdmin = Boolean(user?.isAdmin);

  const admin = useAdminDashboard(isAdmin);
  const currentAdmin = admin.data?.admin || user;
  const notifications = useAdminNotifications(currentAdmin, admin.data);

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    setHighlighted(null);
  };

  const handleSelectNotification = (item) => {
    if (item?.targetTab) {
      setActiveTab(item.targetTab);
    }
    setHighlighted(
      item?.targetItemId ? { tab: item.targetTab, id: item.targetItemId } : null
    );
  };

  const handleLogout = async () => {
    onBackHome();
    await logout();
  };

  if (!user || !isAdmin) {
    return <Navigate to={ROUTES[PAGES.memberSpace]} replace />;
  }

  return (
    <div className={styles.portalShell}>
      <AdminSpaceSidebar
        user={currentAdmin}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onBackHome={onBackHome}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className={styles.workspace}>
        <AdminSpaceHeader
          fullName={currentAdmin.fullName}
          activeTab={activeTab}
          notifications={notifications}
          onSelectNotification={handleSelectNotification}
          onRefresh={() => admin.reload()}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {admin.loading && !admin.data ? (
          <div className={styles.loadingState}>Chargement de la console d’administration...</div>
        ) : (
          <div className={styles.workspaceBody}>
            {activeTab === 'overview' && (
              <AdminOverviewTab
                adminUser={currentAdmin}
                data={admin.data}
                onSelectTab={setActiveTab}
                onUpdateDailyWord={admin.updateDailyWord}
              />
            )}
            {activeTab === 'members' && (
              <AdminMembersTab
                members={admin.data?.members}
                currentAdminId={currentAdmin.id}
                highlightedId={highlighted?.tab === 'members' ? highlighted.id : null}
                onUpdateMember={admin.updateMember}
                onDeleteMember={admin.deleteMember}
              />
            )}
            {activeTab === 'donations' && (
              <AdminDonationsTab
                donations={admin.data?.donations}
                highlightedId={highlighted?.tab === 'donations' ? highlighted.id : null}
                onUpdateStatus={admin.updateDonationStatus}
                onDeleteDonation={admin.deleteDonation}
              />
            )}
            {activeTab === 'messages' && (
              <AdminMessagesTab
                messages={admin.data?.messages}
                highlightedId={highlighted?.tab === 'messages' ? highlighted.id : null}
                onToggleMessage={admin.toggleMessage}
                onReplyMessage={admin.replyMessage}
                onDeleteMessage={admin.deleteMessage}
              />
            )}
            {activeTab === 'events' && (
              <AdminEventsTab
                events={admin.data?.events}
                members={admin.data?.members}
                onCreateEvent={admin.createEvent}
                onDeleteEvent={admin.deleteEvent}
              />
            )}
            {activeTab === 'newsletter' && (
              <AdminNewsletterTab
                subscribers={admin.data?.subscribers}
                campaigns={admin.data?.campaigns}
                events={admin.data?.events}
                highlightedEventId={highlighted?.tab === 'newsletter' ? highlighted.id : null}
                onToggleSubscriber={admin.toggleSubscriber}
                onDeleteSubscriber={admin.deleteSubscriber}
                onBroadcastNewsletter={admin.broadcastNewsletter}
              />
            )}
            {activeTab === 'account' && (
              <AdminAccountTab
                adminUser={currentAdmin}
                onReload={() => admin.reload()}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
