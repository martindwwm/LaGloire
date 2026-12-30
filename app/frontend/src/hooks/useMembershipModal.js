import { useCallback, useState } from 'react';
import { DEFAULT_MEMBERSHIP_TIER, MEMBERSHIP_TIERS } from '../utils/constants';

/**
 * État de la modale d'adhésion. Le palier « donateur » redirige
 * vers la page de don plutôt que d'ouvrir la modale.
 */
export function useMembershipModal(onOpenDonation) {
  const [isOpen, setIsOpen] = useState(false);
  const [tier, setTier] = useState(DEFAULT_MEMBERSHIP_TIER);
  const [initialTab, setInitialTab] = useState('register');

  const open = useCallback(
    (requestedTier = DEFAULT_MEMBERSHIP_TIER, tab = 'register') => {
      if (requestedTier === MEMBERSHIP_TIERS.DONOR) {
        onOpenDonation();
        return;
      }
      setTier(typeof requestedTier === 'string' ? requestedTier : DEFAULT_MEMBERSHIP_TIER);
      setInitialTab(tab === 'login' ? 'login' : 'register');
      setIsOpen(true);
    },
    [onOpenDonation]
  );

  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, tier, initialTab, open, close };
}
