import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import { MemberPrayerHistory } from './MemberPrayerHistory';
import { usePrayerSubmission } from './usePrayerSubmission';
import styles from './MemberSpaceTabs.module.css';

export function MemberPrayersTab({ messages = [], onReload }) {
  const { t } = useTranslation();
  const { register, prayerText, submitting, onSubmit } = usePrayerSubmission(onReload);

  return (
    <div className={styles.splitStack}>
      <section className={styles.panelCard}>
        <h2 className={styles.panelTitle}>{t('memberSpace.prayers.title')}</h2>
        <p className={styles.panelSubtitle}>{t('memberSpace.prayers.subtitle')}</p>

        <form className={styles.formStack} onSubmit={onSubmit} noValidate>
          <textarea
            rows={4}
            className={styles.textarea}
            placeholder={t('memberSpace.prayers.placeholder')}
            {...register('message', {
              required: true,
              validate: (v) => v.trim().length >= 10,
            })}
          />
          <div>
            <Button
              type="submit"
              variant="primary"
              isLoading={submitting}
              disabled={prayerText.trim().length < 10}
            >
              {t('memberSpace.prayers.submitBtn')}
            </Button>
          </div>
        </form>
      </section>

      <MemberPrayerHistory messages={messages} onReload={onReload} />
    </div>
  );
}
