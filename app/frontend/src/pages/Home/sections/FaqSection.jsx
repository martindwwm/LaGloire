import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SectionHeader, StaggerGroup } from "../../../components/common";
import { SECTION_IDS } from "../../../config/site";
import { FaqItem } from "./FaqItem";
import sharedStyles from "../HomePage.module.css";
import styles from "./FaqSection.module.css";

const NONE_OPEN = -1;

export function FaqSection() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(0);
  const faqItems = t("faq.items", { returnObjects: true });

  return (
    <section
      id={SECTION_IDS.faq}
      className={`${sharedStyles.section} ${sharedStyles.sectionAlt}`}
    >
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t("faq.tag")}
          title={t("faq.title")}
          subtitle={t("faq.subtitle")}
          align="center"
        />

        <StaggerGroup stagger={0.1} className={styles.faqAccordion}>
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <FaqItem
                key={index}
                item={item}
                index={index}
                isOpen={isOpen}
                onToggle={() => setOpenFaq(isOpen ? NONE_OPEN : index)}
              />
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
