import { useRef } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { MemberAvatar } from './MemberAvatar';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { resizeAvatarImage } from './resizeAvatarImage';
import styles from './MemberSpaceTabs.module.css';

export function MemberAvatarPicker({ user, avatarUrl, onChangeAvatar }) {
  const { t } = useTranslation();
  const inputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeAvatarImage(file);
      onChangeAvatar(dataUrl);
    } catch (err) {
      toast.error(err?.message || 'Image non supportée.');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div className={styles.avatarPickerRow}>
      <MemberAvatar user={user} size="lg" avatarUrlOverride={avatarUrl} />

      <div className={styles.avatarPickerMeta}>
        <strong className={styles.avatarPickerTitle}>{t('memberSpace.profile.photoTitle')}</strong>
        <p className={styles.avatarPickerHint}>{t('memberSpace.profile.photoHint')}</p>

        <div className={styles.avatarPickerActions}>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className={styles.hiddenFile}
            onChange={handleFileChange}
          />
          <button
            type="button"
            className={styles.photoUploadBtn}
            onClick={() => inputRef.current?.click()}
          >
            <MemberSpaceIcon name="camera" size={15} />
            <span>{t('memberSpace.profile.photoUploadBtn')}</span>
          </button>

          {avatarUrl && (
            <button
              type="button"
              className={styles.photoRemoveBtn}
              onClick={() => onChangeAvatar('')}
            >
              <MemberSpaceIcon name="trash" size={15} />
              <span>{t('memberSpace.profile.photoRemoveBtn')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
