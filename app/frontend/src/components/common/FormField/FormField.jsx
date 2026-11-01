import styles from './FormField.module.css';

export function FormField({
  id,
  label,
  error,
  children,
  className = '',
  labelClassName = '',
  errorClassName = '',
}) {
  return (
    <div className={className || styles.field}>
      {label && (
        <label htmlFor={id} className={labelClassName || styles.label}>
          {label}
        </label>
      )}
      {children}
      {error && (
        <span className={errorClassName || styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
