import { validateStrongPassword } from '../../utils/passwordPolicy';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^[0-9+\s().-]{8,20}$/;

export const getDefaultValues = (role) => ({
  fullName: '',
  email: '',
  password: '',
  phone: '',
  role,
  motivation: '',
});

export const getInputFields = (k, t, getValues) => [
  {
    name: 'fullName',
    id: 'member-fullname',
    type: 'text',
    autoComplete: 'name',
    rules: {
      required: k('fullNameRequired'),
      minLength: { value: 2, message: k('fullNameMin') },
    },
  },
  {
    name: 'email',
    id: 'member-email',
    type: 'email',
    autoComplete: 'email',
    rules: {
      required: k('emailRequired'),
      pattern: { value: EMAIL_PATTERN, message: k('emailInvalid') },
    },
  },
  {
    name: 'password',
    id: 'member-password',
    type: 'password',
    autoComplete: 'new-password',
    rules: {
      required: k('passwordRequired'),
      validate: (value) =>
        validateStrongPassword(value, t, {
          email: getValues?.('email'),
          fullName: getValues?.('fullName'),
        }),
    },
  },
  {
    name: 'phone',
    id: 'member-phone',
    type: 'tel',
    autoComplete: 'tel',
    rules: { pattern: { value: PHONE_PATTERN, message: k('phoneInvalid') } },
  },
];
