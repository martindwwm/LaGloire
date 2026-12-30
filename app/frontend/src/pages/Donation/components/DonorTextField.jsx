import { FormField } from '../../../components/common';
import { cx } from '../../../utils/cx';
import styles from '../DonationPage.module.css';

/**
 * FormField + <input> pre-wired with the donation page styles.
 * `registration` is the result of `register(name, rules)`.
 */
export function DonorTextField({ id, label, error, registration, ...inputProps }) {
  return (
    <FormField
      id={id}
      label={label}
      error={error?.message}
      className={styles.formGroup}
      labelClassName={styles.label}
      errorClassName={styles.errorText}
    >
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={cx(styles.input, error && styles.inputError)}
        {...inputProps}
        {...registration}
      />
    </FormField>
  );
}
