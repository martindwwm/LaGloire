import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import adminStyles from './AdminSpace.module.css';

export function AdminMessageReplyBox({ recipientEmail, onSendReply, onCancel }) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: { reply: '' },
  });

  const replyText = watch('reply') || '';

  const onSubmit = handleSubmit(async ({ reply }) => {
    const trimmed = reply.trim();
    if (trimmed.length < 3) return;
    await onSendReply(trimmed);
    reset();
    onCancel();
  });

  return (
    <form className={adminStyles.replyBox} onSubmit={onSubmit} noValidate>
      <span className={adminStyles.replyHint}>
        {t('adminSpace.messages.replyToLabel')} <strong>{recipientEmail}</strong>
      </span>
      <textarea
        rows={3}
        className={tabStyles.textarea}
        placeholder={t('adminSpace.messages.replyPlaceholder')}
        {...register('reply', {
          required: true,
          validate: (v) => v.trim().length >= 3,
        })}
      />
      <div className={adminStyles.actionsCell}>
        <Button
          type="submit"
          variant="primary"
          size="sm"
          isLoading={isSubmitting}
          disabled={replyText.trim().length < 3}
        >
          {t('adminSpace.messages.sendReplyBtn')}
        </Button>
        <button type="button" className={adminStyles.actionBtn} onClick={onCancel}>
          {t('adminSpace.messages.cancelReplyBtn')}
        </button>
      </div>
    </form>
  );
}
