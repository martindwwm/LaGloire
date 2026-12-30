import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { apiService } from '../../api/endpoints';
import { Button } from '../../components/common';
import styles from './VerifyEmailPage.module.css';

/**
 * Page publique de confirmation d'adresse e-mail (`/verifier-email?token=...`).
 * Appelle `GET /api/auth/verify-email` et affiche un retour clair à l'utilisateur.
 */
export function VerifyEmailPage({ onOpenMemberSpace, onBackHome }) {
  const { i18n } = useTranslation();
  const isEn = i18n.resolvedLanguage === 'en';
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [state, setState] = useState(() =>
    token
      ? { status: 'loading', message: '' }
      : {
          status: 'error',
          message: isEn
            ? 'Missing or invalid verification link.'
            : 'Lien de confirmation manquant ou invalide.',
        }
  );

  useEffect(() => {
    if (!token) return undefined;
    let cancelled = false;

    apiService
      .verifyEmail(token)
      .then((res) => {
        if (cancelled) return;
        setState({
          status: 'success',
          message:
            res?.message ||
            (isEn
              ? 'Your email address has been successfully verified.'
              : 'Votre adresse e-mail a bien été confirmée.'),
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setState({
          status: 'error',
          message:
            err?.message ||
            (isEn
              ? 'This verification link has expired or is invalid.'
              : 'Ce lien de confirmation est invalide ou a expiré.'),
        });
      });

    return () => {
      cancelled = true;
    };
  }, [token, isEn]);

  return (
    <section className={styles.pageSection}>
      <div className={styles.card}>
        {state.status === 'loading' && (
          <>
            <span className={styles.iconNeutral} aria-hidden="true">
              <Loader2 size={28} className={styles.spinner} />
            </span>
            <h1 className={styles.title}>
              {isEn ? 'Verifying your email…' : 'Vérification en cours…'}
            </h1>
            <p className={styles.text}>
              {isEn
                ? 'Please wait a moment while we confirm your address.'
                : 'Merci de patienter quelques instants pendant la validation de votre adresse.'}
            </p>
          </>
        )}

        {state.status === 'success' && (
          <>
            <span className={styles.iconSuccess} aria-hidden="true">
              <CheckCircle2 size={30} />
            </span>
            <h1 className={styles.title}>
              {isEn ? 'Email address confirmed' : 'Adresse e-mail confirmée'}
            </h1>
            <p className={styles.text}>{state.message}</p>
            <div className={styles.actions}>
              <Button type="button" variant="primary" size="md" onClick={onOpenMemberSpace}>
                {isEn ? 'Go to Member Space' : 'Accéder à mon espace membre'}
              </Button>
              <Button type="button" variant="secondary" size="md" onClick={onBackHome}>
                {isEn ? 'Back to home' : 'Retour à l’accueil'}
              </Button>
            </div>
          </>
        )}

        {state.status === 'error' && (
          <>
            <span className={styles.iconError} aria-hidden="true">
              <XCircle size={30} />
            </span>
            <h1 className={styles.title}>
              {isEn ? 'Verification failed' : 'Lien invalide ou expiré'}
            </h1>
            <p className={styles.text}>{state.message}</p>
            <div className={styles.actions}>
              <Button type="button" variant="primary" size="md" onClick={onOpenMemberSpace}>
                {isEn ? 'Open Member Space' : 'Ouvrir mon espace membre'}
              </Button>
              <Button type="button" variant="secondary" size="md" onClick={onBackHome}>
                {isEn ? 'Back to home' : 'Retour à l’accueil'}
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
