import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { apiService } from '../../api/endpoints';

export function useForgotPassword() {
  const [serverError, setServerError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(async ({ email }) => {
    setServerError('');
    try {
      const res = await apiService.requestPasswordReset(email);
      setSubmittedEmail(email);
      toast.dismiss();
      toast.success(res?.message || 'Lien de réinitialisation envoyé.', {
        id: 'auth-forgot',
        duration: 2800,
      });
    } catch (err) {
      const msg = err?.message || 'Impossible d’envoyer le lien de réinitialisation.';
      setServerError(msg);
      toast.error(msg);
    }
  });

  return {
    register,
    errors,
    isSubmitting,
    serverError,
    submittedEmail,
    onSubmit,
  };
}
