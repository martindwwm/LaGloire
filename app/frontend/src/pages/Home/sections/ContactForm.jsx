import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { FormField } from '../../../components/common';
import { cx } from '../../../utils/cx';
import { EASE_OUT_EXPO } from '../../../utils/motion';
import sharedStyles from '../HomePage.module.css';
import styles from './ContactSection.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ onSubmitted }) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { name: '', email: '', message: '' },
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => window.setTimeout(resolve, 400));
    onSubmitted(data);
  };

  return (
    <motion.form
      key="contact-form"
      className={styles.contactForm}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
    >
      <FormField
        id="contact-name"
        label={t('contact.form.nameLabel')}
        error={errors.name?.message}
      >
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder={t('contact.form.namePlaceholder')}
          aria-invalid={Boolean(errors.name)}
          className={cx(styles.formInput, errors.name && styles.formInputError)}
          {...register('name', {
            required: t('contact.form.nameRequired'),
            minLength: { value: 2, message: t('contact.form.nameMin') },
          })}
        />
      </FormField>

      <FormField
        id="contact-email"
        label={t('contact.form.emailLabel')}
        error={errors.email?.message}
      >
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder={t('contact.form.emailPlaceholder')}
          aria-invalid={Boolean(errors.email)}
          className={cx(
            styles.formInput,
            errors.email && styles.formInputError
          )}
          {...register('email', {
            required: t('contact.form.emailRequired'),
            pattern: {
              value: EMAIL_PATTERN,
              message: t('contact.form.emailInvalid'),
            },
          })}
        />
      </FormField>

      <FormField
        id="contact-message"
        label={t('contact.form.messageLabel')}
        error={errors.message?.message}
      >
        <textarea
          id="contact-message"
          rows={4}
          placeholder={t('contact.form.messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          className={cx(
            styles.formTextarea,
            errors.message && styles.formInputError
          )}
          {...register('message', {
            required: t('contact.form.messageRequired'),
            minLength: { value: 10, message: t('contact.form.messageMin') },
          })}
        />
      </FormField>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        className={sharedStyles.btnOrderNow}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
      </motion.button>
    </motion.form>
  );
}
