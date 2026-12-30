import { StaggerGroup, StaggerItem } from "../../../components/common";
import styles from "./ContactSection.module.css";

export function ContactDetailsList({ details }) {
  return (
    <StaggerGroup stagger={0.1} className={styles.contactInfo}>
      {details.map((item, index) => (
        <StaggerItem
          key={index}
          variant="left"
          className={styles.contactItem}
        >
          <span className={styles.contactLabel}>{item.label}</span>
          {item.href ? (
            <a href={item.href} className={styles.contactValLink}>
              {item.value}
            </a>
          ) : (
            <span className={styles.contactVal}>{item.value}</span>
          )}
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
