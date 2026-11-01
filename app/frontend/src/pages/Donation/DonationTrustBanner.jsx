import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/common';
import styles from './DonationTrustBanner.module.css';

function TrustIcon({ id }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (id === 'security') {
    return (
      <svg {...props}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    );
  }
  if (id === 'tax') {
    return (
      <svg {...props}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    );
  }
  if (id === 'transparency') {
    return (
      <svg {...props}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5z" />
      <circle cx="12" cy="16" r="1.5" />
    </svg>
  );
}

export function DonationTrustBanner() {
  const { t } = useTranslation();
  const trustItems = t('donationPage.trust', { returnObjects: true });

  return (
    <Reveal variant="up" delay={140} className={styles.trustGrid}>
      {trustItems.map((item) => (
        <div key={item.id} className={styles.trustCard}>
          <div className={styles.trustIconBox}>
            <TrustIcon id={item.id} />
          </div>
          <div className={styles.trustContent}>
            <h3 className={styles.trustTitle}>{item.title}</h3>
            <p className={styles.trustDesc}>{item.description}</p>
          </div>
        </div>
      ))}
    </Reveal>
  );
}
