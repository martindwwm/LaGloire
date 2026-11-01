/**
 * Concatène des noms de classes en ignorant les valeurs falsy.
 * @example cx(styles.card, isActive && styles.active) // "card active"
 * @param {...(string|false|null|undefined)} classes
 * @returns {string}
 */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
