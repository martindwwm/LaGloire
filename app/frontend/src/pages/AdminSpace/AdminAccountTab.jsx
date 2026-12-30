import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminPasswordCard } from './AdminPasswordCard';
import { AdminProfileCard } from './AdminProfileCard';

/** Onglet Mon Compte & Sécurité de l'administrateur. */
export function AdminAccountTab({ adminUser, onReload }) {
  return (
    <div className={tabStyles.splitStack}>
      <AdminProfileCard adminUser={adminUser} onReload={onReload} />
      <AdminPasswordCard adminUser={adminUser} />
    </div>
  );
}
