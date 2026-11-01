/**
 * Expose la position du pointeur relative à l'élément survolé sous forme
 * de variables CSS (--spot-x / --spot-y), exploitées par l'effet
 * « spotlight » des cartes.
 * @param {PointerEvent} event
 */
export function trackPointer(event) {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  element.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  element.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}
