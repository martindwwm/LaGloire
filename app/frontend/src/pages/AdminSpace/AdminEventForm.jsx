import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminEventAudiencePicker } from './AdminEventAudiencePicker';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/** Formulaire de publication d'un événement avec ciblage d'audience et option newsletter. */
export function AdminEventForm({ members = [], onCreateEvent }) {
  const { t } = useTranslation();
  const [audienceMode, setAudienceMode] = useState('all');
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedMemberIds, setSelectedMemberIds] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      eventDate: '',
      location: '',
      linkUrl: '',
      description: '',
      includeInNewsletter: true,
      sendNewsletterEmail: false,
    },
  });

  const includeInNewsletter = watch('includeInNewsletter');

  const toggleRole = (role) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const toggleMember = (id) => {
    setSelectedMemberIds((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const selectAllVisible = (ids) => {
    const allAlreadySelected = ids.length > 0 && ids.every((id) => selectedMemberIds.includes(id));
    if (allAlreadySelected) {
      setSelectedMemberIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setSelectedMemberIds((prev) => [...new Set([...prev, ...ids])]);
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    await onCreateEvent({
      ...values,
      audienceMode,
      targetRoles: audienceMode === 'roles' ? selectedRoles : [],
      targetMemberIds: audienceMode === 'members' ? selectedMemberIds : [],
      sendNewsletterEmail: values.includeInNewsletter && values.sendNewsletterEmail,
    });
    reset();
    setAudienceMode('all');
    setSelectedRoles([]);
    setSelectedMemberIds([]);
  });

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('adminSpace.events.createTitle')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.events.createSubtitle')}</p>

      <form className={tabStyles.formGrid} onSubmit={onSubmit} noValidate>
        <label className={tabStyles.fieldGroup}>
          <span>{t('adminSpace.events.titleLabel')}</span>
          <input
            type="text"
            className={tabStyles.input}
            placeholder={t('adminSpace.events.titlePlaceholder')}
            {...register('title', { required: true })}
          />
        </label>

        <label className={tabStyles.fieldGroup}>
          <span>{t('adminSpace.events.dateLabel')}</span>
          <input
            type="datetime-local"
            className={tabStyles.input}
            {...register('eventDate', { required: true })}
          />
        </label>

        <label className={tabStyles.fieldGroup}>
          <span>{t('adminSpace.events.locationLabel')}</span>
          <input
            type="text"
            className={tabStyles.input}
            placeholder={t('adminSpace.events.locationPlaceholder')}
            {...register('location', { required: true })}
          />
        </label>

        <label className={tabStyles.fieldGroup}>
          <span>{t('adminSpace.events.linkLabel')}</span>
          <input type="url" className={tabStyles.input} placeholder="https://..." {...register('linkUrl')} />
        </label>

        <label className={tabStyles.fieldGroupFull}>
          <span>{t('adminSpace.events.descLabel')}</span>
          <textarea
            rows={3}
            className={tabStyles.textarea}
            placeholder={t('adminSpace.events.descPlaceholder')}
            {...register('description', { required: true })}
          />
        </label>

        <AdminEventAudiencePicker
          members={members}
          audienceMode={audienceMode}
          onChangeMode={setAudienceMode}
          selectedRoles={selectedRoles}
          onToggleRole={toggleRole}
          selectedMemberIds={selectedMemberIds}
          onToggleMember={toggleMember}
          onSelectAllVisible={selectAllVisible}
        />

        <label className={tabStyles.checkboxRow}>
          <input type="checkbox" {...register('includeInNewsletter')} />
          <span>{t('adminSpace.events.includeInNewsletterLabel')}</span>
        </label>

        {includeInNewsletter && (
          <label className={tabStyles.checkboxRow}>
            <input type="checkbox" {...register('sendNewsletterEmail')} />
            <span>{t('adminSpace.events.sendNewsletterEmailLabel')}</span>
          </label>
        )}

        <div className={tabStyles.fieldGroupFull}>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            <AdminSpaceIcon name="events" size={15} />
            <span>{t('adminSpace.events.publishBtn')}</span>
          </Button>
        </div>
      </form>
    </section>
  );
}
