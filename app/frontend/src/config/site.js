/**
 * Configuration éditoriale et de navigation du site.
 * Centralise les identifiants de sections pour garantir la cohérence
 * entre la navbar, le footer, le scroll-spy et les ancres.
 */

export const SITE = Object.freeze({
  name: 'LaGloire de Dieu',
  shortName: 'LaGloire',
  email: 'seraessobenie@gmail.com',
  phoneLabel: '01 42 00 00 00',
  phoneHref: 'tel:+33142000000',
  city: 'Paris',
  youtubeUrl:
    import.meta.env.VITE_YOUTUBE_CHANNEL_URL ||
    'https://www.youtube.com/@lagloirealgtv',
});

export const SECTION_IDS = Object.freeze({
  hero: 'hero',
  about: 'qui-sommes-nous',
  pillars: 'objectifs',
  youtube: 'youtube',
  upcoming: 'a-venir',
  membership: 'adhesion',
  faq: 'faq',
  contact: 'contact',
});

/** Liens de la navigation principale (ordre d'apparition dans la page). */
export const NAV_LINKS = Object.freeze([
  { id: SECTION_IDS.about, label: 'Qui sommes-nous', i18nKey: 'nav.about' },
  { id: SECTION_IDS.pillars, label: 'Nos objectifs', i18nKey: 'nav.objectives' },
  { id: SECTION_IDS.youtube, label: 'YouTube', i18nKey: 'nav.youtube' },
  { id: SECTION_IDS.upcoming, label: 'À venir', i18nKey: 'nav.upcoming' },
  { id: SECTION_IDS.membership, label: 'Adhésion', i18nKey: 'nav.membership' },
  { id: SECTION_IDS.faq, label: 'FAQ', i18nKey: 'nav.faq' },
  { id: SECTION_IDS.contact, label: 'Contact', i18nKey: 'nav.contact' },
]);

/** Identifiants suivis par le scroll-spy (référence stable). */
export const NAV_SECTION_IDS = Object.freeze(NAV_LINKS.map((link) => link.id));

/** Liens « Navigation » du footer (alignés sur la navbar, sans doublon « Accueil »). */
export const FOOTER_LINKS = Object.freeze([...NAV_LINKS]);

/** Décalage (px) appliqué aux défilements programmatiques (navbar fixe). */
export const SCROLL_OFFSET = 84;
