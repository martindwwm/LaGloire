import styles from "./Footer.module.css";

/** Footer column with a title and a list of `{ key, href, label, onClick }` links. */
export function FooterLinkColumn({ title, links }) {
  return (
    <div>
      <h4 className={styles.colTitle}>{title}</h4>
      <ul className={styles.linkList}>
        {links.map((link) => (
          <li key={link.key}>
            <a href={link.href} onClick={link.onClick}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
