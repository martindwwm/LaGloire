import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../../api/endpoints';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Form state + validation rules for the contact form connected to `POST /api/contact`. */
export function useContactForm(onSubmitted) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { name: '', email: '', message: '' },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      await apiService.submitContact(data);
      toast.success(t('contact.form.successTitle'));
      onSubmitted(data);
    } catch (error) {
      toast.error(error.message || 'Impossible d’envoyer votre message.');
    }
  });

  const rules = {
    name: {
      required: t('contact.form.nameRequired'),
      minLength: { value: 2, message: t('contact.form.nameMin') },
    },
    email: {
      required: t('contact.form.emailRequired'),
      pattern: { value: EMAIL_PATTERN, message: t('contact.form.emailInvalid') },
    },
    message: {
      required: t('contact.form.messageRequired'),
      minLength: { value: 10, message: t('contact.form.messageMin') },
    },
  };

  const field = (name) => register(name, rules[name]);

  return { field, errors, isSubmitting, onSubmit };
}
