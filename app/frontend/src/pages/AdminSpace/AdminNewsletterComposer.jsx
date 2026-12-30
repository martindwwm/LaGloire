import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, ConfirmDialog } from '../../components/common';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/**
 * Formulaire de diffusion de la newsletter aux abonnés actifs (via react-hook-form).
 */
export function AdminNewsletterComposer({ activeCount = 0, onSendBroadcast }) {
  const { t } = useTranslation();
  const [pendingPayload, setPendingPayload] = useState(null);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: { subject: '', message: '' },
  });

  const subject = watch('subject') || '';
  const message = watch('message') || '';
  const canSubmit =
    activeCount > 0 && subject.trim().length >= 3 && message.trim().length >= 10;

  const onSubmit = handleSubmit((values) => {
    if (!canSubmit) return;
    setPendingPayload({
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  });

  const handleConfirmSend = async () => {
    const payload = pendingPayload;
    setPendingPayload(null);
    if (!payload) return;
    try {
      await onSendBroadcast(payload);
      reset();
    } catch {
      // Le toast d'erreur est géré par useAdminDashboard
    }
  };

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('adminSpace.newsletter.broadcastTitle')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.newsletter.broadcastSubtitle')}</p>

      <form className={tabStyles.formStack} onSubmit={onSubmit} noValidate>
        <label className={tabStyles.fieldGroup}>
          <span>{t('adminSpace.newsletter.subjectLabel')}</span>
          <input
            type="text"
            className={tabStyles.input}
            maxLength={160}
            placeholder={t('adminSpace.newsletter.subjectPlaceholder')}
            {...register('subject', {
              required: true,
              validate: (v) => v.trim().length >= 3,
            })}
          />
        </label>

        <label className={tabStyles.fieldGroup}>
          <span>{t('adminSpace.newsletter.messageLabel')}</span>
          <textarea
            rows={5}
            className={tabStyles.textarea}
            placeholder={t('adminSpace.newsletter.messagePlaceholder')}
            {...register('message', {
              required: true,
              validate: (v) => v.trim().length >= 10,
            })}
          />
        </label>

        <div>
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            disabled={!canSubmit}
          >
            <AdminSpaceIcon name="newsletter" size={15} />
            <span>{t('adminSpace.newsletter.sendBroadcastBtn')}</span>
          </Button>
        </div>
      </form>

      <ConfirmDialog
        isOpen={pendingPayload !== null}
        danger={false}
        message={t('adminSpace.newsletter.broadcastConfirm', { count: activeCount })}
        confirmLabel={t('adminSpace.newsletter.sendBroadcastBtn')}
        onConfirm={handleConfirmSend}
        onCancel={() => setPendingPayload(null)}
      />
    </section>
  );
}
