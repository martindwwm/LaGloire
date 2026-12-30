import { StaggerGroup, StaggerItem } from '../../../components/common';
import { SPRING_SOFT } from '../../../utils/motion';
import { trackPointer } from '../../../utils/pointer';
import styles from './AboutSection.module.css';

export function AboutValuesGrid({ values }) {
  return (
    <StaggerGroup stagger={0.14} className={styles.aboutCards}>
      {values.map((val, index) => (
        <StaggerItem
          key={index}
          variant="right"
          as="article"
          className={styles.valueCard}
          whileHover={{ x: 6 }}
          transition={SPRING_SOFT}
          onPointerMove={trackPointer}
        >
          <span className={styles.valueIndex}>{val.tag}</span>
          <h3 className={styles.valueTitle}>{val.title}</h3>
          <p className={styles.valueDesc}>{val.description}</p>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
