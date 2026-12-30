import { useTranslation } from 'react-i18next';
import { SECTION_IDS } from '../../../config/site';
import { useAuthUser } from '../../../hooks/useAuthUser';
import { MEMBERSHIP_TIERS } from '../../../utils/constants';
import { cx } from '../../../utils/cx';
import { DesktopNavLinks } from './DesktopNavLinks';
import { MobileDrawer } from './MobileDrawer';
import { NavbarActionBar } from './NavbarActionBar';
import { NavBrand } from './NavBrand';
import { useMobileMenu } from './useMobileMenu';
import styles from './Navbar.module.css';

export function Navbar({
  onOpenMembership,
  onOpenMemberSpace,
  activeSection = SECTION_IDS.hero,
  isScrolled = false,
  onNavigate,
}) {
  const { t } = useTranslation();
  const menu = useMobileMenu();
  const { user } = useAuthUser();

  const handleLinkClick = (sectionId) => (event) => {
    menu.close();
    onNavigate?.(sectionId, event);
  };

  const handleJoin = () => {
    menu.close();
    if (user && onOpenMemberSpace) {
      onOpenMemberSpace();
      return;
    }
    onOpenMembership(MEMBERSHIP_TIERS.MEMBER);
  };

  const ctaLabel = user
    ? `✓ ${user.fullName.split(' ')[0]} · ${t('memberSpace.navButtonLabel')}`
    : t('nav.joinCta');

  return (
    <header className={cx(styles.navbar, isScrolled && styles.navbarScrolled)}>
      <div className={styles.inner}>
        <NavBrand onClick={handleLinkClick(SECTION_IDS.hero)} />
        <DesktopNavLinks activeSection={activeSection} onLinkClick={handleLinkClick} />
        <NavbarActionBar
          ctaLabel={ctaLabel}
          isMenuOpen={menu.isOpen}
          onJoin={handleJoin}
          onToggleMenu={menu.toggle}
        />
      </div>

      <MobileDrawer
        isOpen={menu.isOpen}
        activeSection={activeSection}
        ctaLabel={ctaLabel}
        onClose={menu.close}
        onLinkClick={handleLinkClick}
        onJoin={handleJoin}
      />
    </header>
  );
}
