import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { apiService } from '../../api/endpoints';

export function useMemberLogin(onSuccess) {
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (credentials) => {
    setServerError('');
    try {
      const response = await apiService.loginMember(credentials);
      toast.dismiss();
      toast.success(`Ravi de vous revoir, ${response?.user?.fullName || ''} !`, {
        id: 'auth-login',
        duration: 2600,
      });
      onSuccess?.(response?.user);
    } catch (error) {
      const msg = error.message || 'Identifiants incorrects.';
      setServerError(msg);
      toast.error(msg);
    }
  });

  return { register, errors, isSubmitting, serverError, onSubmit };
}
