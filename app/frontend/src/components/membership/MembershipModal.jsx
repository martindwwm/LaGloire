import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Modal, Button } from '../common';
import { DEFAULT_MEMBERSHIP_TIER } from '../../utils/constants';
import { MembershipFormFields } from './MembershipFormFields';
import styles from './MembershipModal.module.css';

export function MembershipModal({
  isOpen,
  onClose,
  defaultTier = DEFAULT_MEMBERSHIP_TIER,
}) {
  const { t } = useTranslation();
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      role: defaultTier,
      motivation: '',
    },
  });

  useEffect(() => {
    if (isOpen && defaultTier) {
      setValue('role', defaultTier, { shouldValidate: false });
    }
  }, [isOpen, defaultTier, setValue]);

  const onSubmit = async (data) => {
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setSubmittedData(data);
  };

  const handleCloseModal = () => {
    setSubmittedData(null);
    reset({
      fullName: '',
      email: '',
      phone: '',
      role: defaultTier,
      motivation: '',
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCloseModal}
      title={
        submittedData
          ? t('membershipModal.titleSuccess')
          : t('membershipModal.titleJoin')
      }
    >
      {submittedData ? (
        <div className={styles.successBox}>
          <div className={styles.successIcon} aria-hidden="true">
            ✓
          </div>
          <h3 className={styles.successTitle}>
            {t('membershipModal.successHeading')}
          </h3>
          <p className={styles.successText}>
            {t('membershipModal.successThankYou')}{' '}
            <strong>{submittedData.fullName}</strong> !{' '}
            {t('membershipModal.successBodyMiddle')}{' '}
            <strong>
              {t('membershipModal.roleNames', { returnObjects: true })[
                submittedData.role
              ] || submittedData.role}
            </strong>{' '}
            {t('membershipModal.successBodyEnd')}{' '}
            <code className={styles.emailCode}>{submittedData.email}</code>.
          </p>
          <Button
            variant="primary"
            onClick={handleCloseModal}
            className={styles.closeAction}
          >
            {t('common.close')}
          </Button>
        </div>
      ) : (
        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <p className={styles.introText}>{t('membershipModal.intro')}</p>
          <MembershipFormFields register={register} errors={errors} />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
          >
            {t('membershipModal.submit')}
          </Button>
        </form>
      )}
    </Modal>
  );
}
