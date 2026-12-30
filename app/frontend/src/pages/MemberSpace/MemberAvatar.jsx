import styles from './MemberCard.module.css';

/**
 * Affiche la photo de profil du membre (ou son initiale dorée par défaut).
 */
export function MemberAvatar({ user, size = 'md', avatarUrlOverride }) {
  const src = avatarUrlOverride !== undefined ? avatarUrlOverride : user?.avatarUrl;
  const initial = (user?.fullName || 'M').charAt(0).toUpperCase();
  const sizeClass =
    size === 'lg' ? styles.avatarLg : size === 'sm' ? styles.avatarSm : styles.avatarMd;

  return (
    <div className={`${styles.avatarCircle} ${sizeClass}`}>
      {src ? (
        <img src={src} alt={user?.fullName || 'Avatar'} className={styles.avatarImg} />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
}
