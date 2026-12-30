import { Menu, X } from 'lucide-react';

/** Icône burger / croix du bouton de menu mobile via Lucide React. */
export function MenuToggleIcon({ isOpen }) {
  return isOpen ? (
    <X size={22} strokeWidth={2.3} aria-hidden="true" />
  ) : (
    <Menu size={22} strokeWidth={2.3} aria-hidden="true" />
  );
}
