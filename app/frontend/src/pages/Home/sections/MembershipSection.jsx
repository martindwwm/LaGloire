import { useTranslation } from "react-i18next";
import { SectionHeader, StaggerGroup } from "../../../components/common";
import { SECTION_IDS } from "../../../config/site";
import { MembershipCard } from "./MembershipCard";
import sharedStyles from "../HomePage.module.css";
import styles from "./MembershipSection.module.css";

export function MembershipSection({ onOpenMembership }) {
  const { t } = useTranslation();
  const cards = t("membership.cards", { returnObjects: true });

  return (
    <section id={SECTION_IDS.membership} className={sharedStyles.section}>
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t("membership.tag")}
          title={t("membership.title")}
          subtitle={t("membership.subtitle")}
        />

        <StaggerGroup stagger={0.14} className={styles.membershipGrid}>
          {cards.map((card) => (
            <MembershipCard
              key={card.id}
              card={card}
              onSelect={onOpenMembership}
            />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
