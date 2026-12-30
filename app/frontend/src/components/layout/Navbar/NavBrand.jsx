import { useTranslation } from 'react-i18next';
import logoImg from '../../../assets/LaGloire-removebg-preview.png';
import { SECTION_IDS } from '../../../config/site';
import styles from './Navbar.module.css';

/** Logo + nom de l'association, renvoie vers le haut de page. */
export function NavBrand({ onClick }) {
  const { t } = useTranslation();

  return (
    <a href={`#${SECTION_IDS.hero}`} className={styles.brand} onClick={onClick}>
      <img src={logoImg} alt="Logo LaGloire" className={styles.brandLogoImg} />
      <div className={styles.brandTextGroup}>
        <span className={styles.brandName}>{t('nav.brandName')}</span>
        <span className={styles.brandSub}>{t('nav.brandSub')}</span>
      </div>
    </a>
  );
}
