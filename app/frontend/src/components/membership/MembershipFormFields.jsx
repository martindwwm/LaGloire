import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import { PasswordInput, PasswordStrengthMeter } from '../common';
import { MembershipField } from './MembershipField';
import { getInputFields } from './membershipFormConfig';
import styles from './MembershipModal.module.css';

export function MembershipFormFields({ register, watch, getValues, errors }) {
  const { t } = useTranslation();
  const k = (key) => t(`membershipModal.${key}`);
  const options = t('membershipModal.options', { returnObjects: true });
  const watchedPassword = watch ? watch('password') : '';
  const watchedEmail = watch ? watch('email') : '';
  const watchedFullName = watch ? watch('fullName') : '';

  const invalidProps = (name, base) => ({
    'aria-invalid': Boolean(errors[name]),
    className: cx(base, errors[name] && styles.inputError),
  });
  const fieldProps = (id, name, labelKey) => ({
    id,
    label: k(`${labelKey}Label`),
    error: errors[name]?.message,
  });

  const inputFields = getInputFields(k, t, getValues);
  const byName = Object.fromEntries(inputFields.map((f) => [f.name, f]));

  const renderInputField = (field) => {
    const isPassword = field.type === 'password';
    const InputComponent = isPassword ? PasswordInput : 'input';
    return (
      <MembershipField key={field.name} {...fieldProps(field.id, field.name, field.name)}>
        <InputComponent
          id={field.id}
          type={field.type}
          autoComplete={field.autoComplete}
          placeholder={k(`${field.name}Placeholder`)}
          {...invalidProps(field.name, styles.input)}
          {...register(field.name, field.rules)}
        />
      </MembershipField>
    );
  };

  return (
    <div className={styles.registerStack}>
      <div className={styles.rowThree}>
        {renderInputField(byName.fullName)}
        {renderInputField(byName.email)}
        {renderInputField(byName.phone)}
      </div>

      <div className={styles.rowTwo}>
        <MembershipField {...fieldProps('member-role', 'role', 'role')}>
          <select
            id="member-role"
            {...invalidProps('role', styles.select)}
            {...register('role', { required: k('roleRequired') })}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </MembershipField>

        {renderInputField(byName.password)}
      </div>

      <div className={styles.rowTwo}>
        <PasswordStrengthMeter
          password={watchedPassword}
          email={watchedEmail}
          fullName={watchedFullName}
        />

        <MembershipField {...fieldProps('member-motivation', 'motivation', 'motivation')}>
          <textarea
            id="member-motivation"
            rows={3}
            placeholder={k('motivationPlaceholder')}
            className={styles.textarea}
            {...register('motivation', {
              maxLength: { value: 1000, message: k('motivationMax') },
            })}
          />
        </MembershipField>
      </div>
    </div>
  );
}
