import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { apiService } from '../../api/endpoints';
import { validateStrongPassword } from '../../utils/passwordPolicy';

export function useResetPassword(onSuccess) {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const token = (searchParams.get('token') || '').trim();

  const [status, setStatus] = useState(token ? 'verifying' : 'invalid');
  const [accountMeta, setAccountMeta] = useState({ email: '', fullName: '' });
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { password: '', confirmPassword: '' },
  });

  useEffect(() => {
    if (!token) {
      setStatus('invalid');
      return undefined;
    }

    let cancelled = false;
    setStatus('verifying');
    apiService
      .verifyPasswordResetToken(token)
      .then((res) => {
        if (cancelled) return;
        setAccountMeta({
          email: res?.email || '',
          fullName: res?.fullName || '',
        });
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('invalid');
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const validatePassword = (value) =>
    validateStrongPassword(value, t, {
      email: accountMeta.email,
      fullName: accountMeta.fullName,
    });

  const onSubmit = handleSubmit(async ({ password, confirmPassword }) => {
    setServerError('');
    if (password !== confirmPassword) {
      setServerError(t('resetPasswordPage.mismatchError'));
      return;
    }

    try {
      await apiService.resetPassword({ token, password });
      toast.dismiss();
      toast.success(t('resetPasswordPage.successToast'), {
        id: 'auth-reset-success',
        duration: 2600,
      });
      onSuccess?.();
    } catch (err) {
      const msg = err?.message || t('resetPasswordPage.invalidText');
      setServerError(msg);
      toast.error(msg);
    }
  });

  return {
    status,
    accountMeta,
    register,
    watch,
    errors,
    isSubmitting,
    serverError,
    validatePassword,
    onSubmit,
  };
}
