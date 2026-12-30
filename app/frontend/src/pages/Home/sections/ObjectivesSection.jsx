import { useTranslation } from 'react-i18next';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { SPRING_SOFT } from '../../../utils/motion';
import { trackPointer } from '../../../utils/pointer';
import sharedStyles from '../HomePage.module.css';
import styles from './ObjectivesSection.module.css';

export function ObjectivesSection() {
  const { t } = useTranslation();
  const pillars = t('objectives.pillars', { returnObjects: true });

  return (
    <section
      id={SECTION_IDS.pillars}
      className={`${sharedStyles.section} ${sharedStyles.sectionAlt}`}
    >
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t('objectives.tag')}
          title={t('objectives.title')}
          subtitle={t('objectives.subtitle')}
        />

        <StaggerGroup stagger={0.12} className={styles.missionsGrid}>
          {pillars.map((pillar) => (
            <StaggerItem
              key={pillar.number}
              variant="up"
              as="article"
              className={styles.missionCard}
              whileHover={{ y: -5 }}
              transition={SPRING_SOFT}
              onPointerMove={trackPointer}
            >
              <div className={styles.missionHeader}>
                <h3 className={styles.missionTitle}>{pillar.title}</h3>
              </div>
              <p className={styles.missionDesc}>{pillar.description}</p>
              <ul className={styles.missionList}>
                {pillar.items.map((item, index) => (
                  <li key={index}>
                    <span className={styles.bullet} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
