import { FormField } from "../common";
import styles from "./MembershipModal.module.css";

/** FormField pre-configured with the membership modal styles. */
export function MembershipField({ id, label, error, children }) {
  return (
    <FormField
      id={id}
      label={label}
      error={error}
      className={styles.formGroup}
      labelClassName={styles.label}
      errorClassName={styles.errorText}
    >
      {children}
    </FormField>
  );
}
