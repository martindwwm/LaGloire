import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { StaggerItem } from "../../../components/common";
import { cx } from "../../../utils/cx";
import { SPRING_SOFT } from "../../../utils/motion";
import { trackPointer } from "../../../utils/pointer";
import sharedStyles from "../HomePage.module.css";
import styles from "./MembershipSection.module.css";

export function MembershipCard({ card, onSelect }) {
  const { t } = useTranslation();

  return (
    <StaggerItem
      variant="up"
      as="article"
      className={cx(
        styles.membershipCard,
        card.featured && styles.featuredCard,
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
              {t("membership.recommended")}
            </span>
          )}
        </div>
        <h3 className={styles.membershipTitle}>{card.title}</h3>
        <p className={styles.membershipDesc}>{card.description}</p>
        <ul className={styles.perksList}>
          {card.perks.map((perk, index) => (
            <li key={index} className={styles.perkItem}>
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
          card.featured ? sharedStyles.btnOrderNow : sharedStyles.btnBookTable
        }
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onSelect(card.tier)}
      >
        {card.ctaLabel}
      </motion.button>
    </StaggerItem>
  );
}
