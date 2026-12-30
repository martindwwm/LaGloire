import { useTranslation } from 'react-i18next';
import { ScrollProgress } from '../common';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { Footer } from './Footer/Footer';
import { Navbar } from './Navbar/Navbar';
import styles from './Layout.module.css';

export function Layout({
  children,
  currentPage = 'home',
  onNavigateHome,
  onOpenMembership,
  onOpenDonation,
  onOpenMemberSpace,
}) {
  const { t } = useTranslation();
  const { activeSection, scrollProgress, isScrolled } = useScrollSpy();
  const { scrollToSection, scrollToTop } = useSmoothScroll();

  const handleNavigateSection = (sectionId, event) => {
    if (currentPage !== 'home' && onNavigateHome) {
      if (event) event.preventDefault();
      onNavigateHome(sectionId);
      return;
    }
    scrollToSection(sectionId, event);
  };

  return (
    <div className={styles.layout}>
      <a href="#main-content" className="skip-link">
        {t('common.skipToContent')}
      </a>

      <ScrollProgress progress={scrollProgress} onScrollTop={scrollToTop} />

      <Navbar
        onOpenMembership={onOpenMembership}
        onOpenMemberSpace={onOpenMemberSpace}
        activeSection={currentPage === 'home' ? activeSection : ''}
        isScrolled={isScrolled}
        onNavigate={handleNavigateSection}
      />

      <main id="main-content" className={styles.main}>
        {children}
      </main>

      <Footer
        onOpenMembership={onOpenMembership}
        onOpenDonation={onOpenDonation}
        onNavigate={handleNavigateSection}
      />
    </div>
  );
}
