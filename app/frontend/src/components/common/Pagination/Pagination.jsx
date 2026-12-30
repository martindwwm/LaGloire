import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import styles from './Pagination.module.css';

function buildPageNumbers(current, total) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis-start');
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < total - 1) pages.push('ellipsis-end');

  pages.push(total);
  return pages;
}

export function Pagination({ page, totalPages, totalItems, startItem, endItem, onPageChange }) {
  const { i18n } = useTranslation();

  if (totalPages <= 1) return null;

  const isEn = i18n.language === 'en';
  const prevLabel = isEn ? 'Previous' : 'Précédent';
  const nextLabel = isEn ? 'Next' : 'Suivant';
  const rangeText = isEn
    ? `Showing ${startItem}–${endItem} of ${totalItems}`
    : `${startItem}–${endItem} sur ${totalItems}`;
  const pages = buildPageNumbers(page, totalPages);

  return (
    <nav className={styles.paginationBar} aria-label="Pagination">
      <span className={styles.rangeInfo}>{rangeText}</span>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navBtn}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label={prevLabel}
        >
          <ChevronLeft size={15} aria-hidden="true" />
          <span className={styles.navBtnLabel}>{prevLabel}</span>
        </button>

        <div className={styles.pageList}>
          {pages.map((entry) =>
            typeof entry === 'string' ? (
              <span key={entry} className={styles.ellipsis} aria-hidden="true">
                …
              </span>
            ) : (
              <button
                key={entry}
                type="button"
                className={cx(styles.pageBtn, entry === page && styles.pageBtnActive)}
                aria-current={entry === page ? 'page' : undefined}
                onClick={() => onPageChange(entry)}
              >
                {entry}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className={styles.navBtn}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label={nextLabel}
        >
          <span className={styles.navBtnLabel}>{nextLabel}</span>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
