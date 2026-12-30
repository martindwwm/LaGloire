import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminDailyWordEditor({ dailyWord, onSave }) {
  const { t } = useTranslation();
  const [editing, setEditing] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      fr: dailyWord?.fr || '',
      en: dailyWord?.en || '',
    },
  });

  useEffect(() => {
    if (dailyWord) {
      reset({ fr: dailyWord.fr || '', en: dailyWord.en || '' });
    }
  }, [dailyWord, reset]);

  const onSubmit = handleSubmit(async (values) => {
    await onSave(values);
    setEditing(false);
  });

  return (
    <div className={adminStyles.dailyWordBox}>
      <div className={tabStyles.panelHeader}>
        <div>
          <span className={tabStyles.eventTag}>
            <AdminSpaceIcon name="book" size={14} />
            {t('adminSpace.overview.dailyWordTitle')}
          </span>
          <p className={adminStyles.dailyWordPreview}>{dailyWord?.fr}</p>
        </div>
        <button
          type="button"
          className={adminStyles.actionBtn}
          onClick={() => setEditing((v) => !v)}
        >
          <AdminSpaceIcon name="edit" size={14} />
          <span>{editing ? t('adminSpace.messages.cancelReplyBtn') : t('adminSpace.overview.editDailyWordBtn')}</span>
        </button>
      </div>

      {editing && (
        <form className={tabStyles.formGrid} onSubmit={onSubmit} noValidate>
          <label className={tabStyles.fieldGroup}>
            <span>{t('adminSpace.overview.dailyWordFrLabel')}</span>
            <input
              type="text"
              className={tabStyles.input}
              {...register('fr', { required: true })}
            />
          </label>
          <label className={tabStyles.fieldGroup}>
            <span>{t('adminSpace.overview.dailyWordEnLabel')}</span>
            <input
              type="text"
              className={tabStyles.input}
              {...register('en', { required: true })}
            />
          </label>
          <div className={tabStyles.fieldGroupFull}>
            <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
              {t('adminSpace.overview.saveDailyWordBtn')}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
