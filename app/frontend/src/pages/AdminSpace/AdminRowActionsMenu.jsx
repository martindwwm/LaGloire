import { useEffect, useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/**
 * Menu contextuel compact « trois points » pour les actions de ligne de tableau.
 * Évite d'élargir la colonne Actions et de provoquer un défilement horizontal.
 */
export function AdminRowActionsMenu({ label = 'Actions', items = [] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (item) => {
    setOpen(false);
    item.onClick?.();
  };

  return (
    <div className={adminStyles.rowMenuWrap} ref={wrapRef}>
      <button
        type="button"
        className={cx(adminStyles.rowMenuTrigger, open && adminStyles.rowMenuTriggerOpen)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <AdminSpaceIcon name="more" size={16} />
      </button>

      {open && (
        <div className={adminStyles.rowMenuPopover} role="menu">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              className={cx(
                adminStyles.rowMenuItem,
                item.danger && adminStyles.rowMenuItemDanger,
                item.dividerBefore && adminStyles.rowMenuItemDivider
              )}
              onClick={() => handleSelect(item)}
            >
              {item.icon && <AdminSpaceIcon name={item.icon} size={14} />}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
