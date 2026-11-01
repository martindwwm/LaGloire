import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { cx } from '../../../utils/cx';
import { SPRING_SOFT } from '../../../utils/motion';
import { trackPointer } from '../../../utils/pointer';
import sharedStyles from '../HomePage.module.css';
import styles from './MembershipSection.module.css';

export function MembershipSection({ onOpenMembership }) {
  const { t } = useTranslation();
  const cards = t('membership.cards', { returnObjects: true });

  return (
    <section id={SECTION_IDS.membership} className={sharedStyles.section}>
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t('membership.tag')}
          title={t('membership.title')}
          subtitle={t('membership.subtitle')}
        />

        <StaggerGroup stagger={0.14} className={styles.membershipGrid}>
          {cards.map((card) => (
            <StaggerItem
              key={card.id}
              variant="up"
              as="article"
              className={cx(
                styles.membershipCard,
                card.featured && styles.featuredCard
              )}
              whileHover={{ y: -6 }}
              transition={SPRING_SOFT}
              onPointerMove={trackPointer}
            >
              <div className={styles.cardHead}>
                <div className={styles.membershipTopRow}>
                  <span className={styles.membershipType}>{card.type}</span>
                  {card.featured && (
                    <span className={styles.featuredBadge}>
                      {t('membership.recommended')}
                    </span>
                  )}
                </div>
                <h3 className={styles.membershipTitle}>{card.title}</h3>
                <p className={styles.membershipDesc}>{card.description}</p>
                <ul className={styles.perksList}>
                  {card.perks.map((perk) => (
                    <li key={perk} className={styles.perkItem}>
                      <span className={styles.perkCheck} aria-hidden="true">
                        —
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                className={
                  card.featured
                    ? sharedStyles.btnOrderNow
                    : sharedStyles.btnBookTable
                }
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenMembership(card.tier)}
              >
                {card.ctaLabel}
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
