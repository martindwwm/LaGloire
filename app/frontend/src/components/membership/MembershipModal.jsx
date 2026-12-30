import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthUser } from '../../hooks/useAuthUser';
import { DEFAULT_MEMBERSHIP_TIER } from '../../utils/constants';
import { Button, Modal } from '../common';
import { MemberLoginForm } from './MemberLoginForm';
import { MemberProfileView } from './MemberProfileView';
import { MembershipAuthTabs } from './MembershipAuthTabs';
import { MembershipFormFields } from './MembershipFormFields';
import { useMembershipForm } from './useMembershipForm';
import styles from './MembershipModal.module.css';

export function MembershipModal({
  isOpen,
  onClose,
  defaultTier = DEFAULT_MEMBERSHIP_TIER,
  initialTab = 'register',
  onOpenMemberSpace,
}) {
  const { t } = useTranslation();
  const { user, logout } = useAuthUser();
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  const handleAuthSuccess = () => {
    onClose();
    onOpenMemberSpace?.();
  };

  const { register, watch, getValues, errors, isSubmitting, serverError, onSubmit, close } = useMembershipForm({
    isOpen,
    defaultTier,
    onClose,
    onSuccess: handleAuthSuccess,
  });

  const title = user
    ? t('membershipModal.titleProfile')
    : activeTab === 'login'
      ? t('membershipModal.titleLogin')
      : t('membershipModal.titleJoin');

  return (
    <Modal isOpen={isOpen} onClose={close} title={title} size="wide">
      {user ? (
        <MemberProfileView user={user} onLogout={logout} onClose={close} onOpenMemberSpace={onOpenMemberSpace} />
      ) : (
        <>
          <MembershipAuthTabs activeTab={activeTab} onSelectTab={setActiveTab} />
          {activeTab === 'login' ? (
            <MemberLoginForm onSuccess={handleAuthSuccess} />
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <p className={styles.introText}>{t('membershipModal.intro')}</p>
              {serverError && <div className={styles.serverError} role="alert">{serverError}</div>}
              <MembershipFormFields
                register={register}
                watch={watch}
                getValues={getValues}
                errors={errors}
              />
              <Button type="submit" variant="primary" size="md" isLoading={isSubmitting}>
                {t('membershipModal.submit')}
              </Button>
            </form>
          )}
        </>
      )}
    </Modal>
  );
}
