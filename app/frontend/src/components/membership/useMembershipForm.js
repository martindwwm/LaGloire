import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { apiService } from '../../api/endpoints';
import { getDefaultValues } from './membershipFormConfig';

/**
 * Gère l'inscription membre (`POST /api/membership`) et redirige directement vers l'Espace Membre.
 */
export function useMembershipForm({ isOpen, defaultTier, onClose, onSuccess }) {
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: getDefaultValues(defaultTier),
  });

  useEffect(() => {
    if (isOpen && defaultTier) {
      setValue('role', defaultTier, { shouldValidate: false });
    }
  }, [isOpen, defaultTier, setValue]);

  const close = () => {
    setServerError('');
    reset(getDefaultValues(defaultTier));
    onClose();
  };

  const onSubmit = handleSubmit(async (data) => {
    setServerError('');
    try {
      const response = await apiService.registerMember(data);
      const member = response?.member || data;
      toast.dismiss();
      toast.success(`Bienvenue dans votre espace, ${member.fullName} !`, {
        id: 'auth-register',
        duration: 2600,
      });
      reset(getDefaultValues(defaultTier));
      if (onSuccess) {
        onSuccess(member);
      } else {
        onClose();
      }
    } catch (error) {
      const msg = error.message || 'Une erreur est survenue.';
      setServerError(msg);
      toast.error(msg);
    }
  });

  return { register, watch, getValues, errors, isSubmitting, serverError, onSubmit, close };
}
