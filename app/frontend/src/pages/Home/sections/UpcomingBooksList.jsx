import styles from './UpcomingBookSection.module.css';

export function UpcomingBooksList({ books }) {
  return (
    <div className={styles.booksList}>
      {books.map((book, index) => (
        <article key={index} className={styles.bookItem}>
          <h3 className={styles.bookTitle}>{book.title}</h3>
          <p className={styles.bookDesc}>{book.description}</p>
        </article>
      ))}
    </div>
  );
}
