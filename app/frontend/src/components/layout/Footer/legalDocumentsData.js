import { SITE } from '../../../config/site';

/** Contenu structuré (FR / EN) des mentions légales, statuts loi 1901 et politique RGPD. */
export const LEGAL_DOCUMENTS = {
  fr: {
    legal: {
      title: 'Mentions légales',
      sections: [
        {
          heading: '1. Éditeur du site',
          paragraphs: [
            `Le présent site est édité par l’Association ${SITE.name}, association déclarée régie par la loi du 1er juillet 1901 à but non lucratif.`,
            `Siège social : ${SITE.city}, France. Contact : ${SITE.email}.`,
          ],
        },
        {
          heading: '2. Responsable de la publication',
          paragraphs: [
            `Direction Générale de l’Association ${SITE.name}. Pour toute question éditoriale ou demande de retrait, écrivez à ${SITE.email}.`,
          ],
        },
        {
          heading: '3. Propriété intellectuelle',
          paragraphs: [
            `L’ensemble des contenus (textes, visuels, logos, vidéos, publications et ouvrages annoncés) présents sur ce site sont la propriété exclusive de l’Association ${SITE.name} ou font l’objet d’une autorisation d’utilisation. Toute reproduction non autorisée est interdite.`,
          ],
        },
        {
          heading: '4. Responsabilité',
          paragraphs: [
            `L’association s’efforce de fournir des informations exactes et à jour, mais ne saurait être tenue responsable d’éventuelles interruptions techniques ou liens vers des plateformes tierces (YouTube, Stripe).`,
          ],
        },
      ],
    },
    statutes: {
      title: 'Statuts — Association loi 1901',
      sections: [
        {
          heading: '1. Forme juridique & objet',
          paragraphs: [
            `L’Association ${SITE.name} est une association à but non lucratif régie par la loi du 1er juillet 1901 et le décret du 16 août 1901.`,
            'Elle a pour objet l’évangélisation, l’enseignement biblique, l’accompagnement spirituel et l’entraide solidaire auprès de toute personne en recherche ou en difficulté.',
          ],
        },
        {
          heading: '2. Membres & engagements',
          paragraphs: [
            'L’association accueille des membres bénévoles, adhérents et membres d’honneur. L’adhésion est libre et gratuite ; chaque membre s’engage à respecter la charte de bienveillance et de transparence de l’association.',
          ],
        },
        {
          heading: '3. Ressources & transparence financière',
          paragraphs: [
            'Les ressources de l’association proviennent exclusivement des dons, offrandes et contributions volontaires de ses membres et sympathisants. Chaque don fait l’objet d’un suivi traçable et d’un reçu consultable dans l’Espace Membre.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Politique de confidentialité & RGPD',
      sections: [
        {
          heading: '1. Données collectées & finalités',
          paragraphs: [
            `Conformément au Règlement Général sur la Protection des Données (RGPD), l’Association ${SITE.name} collecte uniquement les données strictement nécessaires :`,
          ],
          bullets: [
            'Gestion de votre compte membre (nom, e-mail, téléphone, niveau d’engagement, photo de profil).',
            'Suivi pastoral de vos demandes de prière et messages de contact.',
            'Enregistrement et délivrance des reçus pour vos dons et offrandes.',
            'Envoi de la lettre spirituelle (newsletter) uniquement sur consentement explicite.',
          ],
        },
        {
          heading: '2. Paiements sécurisés & sous-traitants',
          paragraphs: [
            'Les paiements par carte bancaire sont traités intégralement par Stripe. Aucune coordonnée bancaire n’est stockée sur nos serveurs. Vos données ne sont jamais vendues ni cédées à des tiers.',
          ],
        },
        {
          heading: '3. Cookies & sécurité',
          paragraphs: [
            'Ce site utilise exclusivement un cookie technique HttpOnly strictement nécessaire à votre session authentifiée. Aucun cookie publicitaire ou traceur commercial n’est déposé.',
          ],
        },
        {
          heading: '4. Vos droits (accès, rectification, suppression)',
          paragraphs: [
            `Vous pouvez à tout moment modifier vos informations, vous désinscrire de la newsletter ou supprimer définitivement votre compte depuis votre Espace Membre (onglet Sécurité), ou en écrivant à ${SITE.email}.`,
          ],
        },
      ],
    },
  },
  en: {
    legal: {
      title: 'Legal Notice',
      sections: [
        {
          heading: '1. Publisher',
          paragraphs: [
            `This website is published by ${SITE.name} Association, a non-profit organization governed by the French Law of July 1, 1901.`,
            `Headquarters: ${SITE.city}, France. Contact: ${SITE.email}.`,
          ],
        },
        {
          heading: '2. Publication Director',
          paragraphs: [
            `Executive Board of ${SITE.name} Association. For any editorial inquiry, please contact ${SITE.email}.`,
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            `All text, visuals, logos, videos, and publications featured on this site are the exclusive property of ${SITE.name} Association. Any unauthorized reproduction is prohibited.`,
          ],
        },
      ],
    },
    statutes: {
      title: 'Association Bylaws (1901 Law)',
      sections: [
        {
          heading: '1. Legal Status & Purpose',
          paragraphs: [
            `${SITE.name} is a non-profit association dedicated to evangelism, biblical teaching, pastoral support, and charitable outreach.`,
          ],
        },
        {
          heading: '2. Membership & Transparency',
          paragraphs: [
            'Membership is open to volunteers, members, and honorary supporters. All resources come from voluntary donations and offerings, tracked transparently with official receipts.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy & GDPR',
      sections: [
        {
          heading: '1. Data Collected & Purpose',
          paragraphs: ['In compliance with GDPR, we collect only the data strictly required for:'],
          bullets: [
            'Managing your member account (name, email, phone, commitment tier, profile photo).',
            'Pastoral follow-up of your prayer requests and contact messages.',
            'Tracking donations and issuing receipts.',
            'Sending our spiritual newsletter with your explicit consent.',
          ],
        },
        {
          heading: '2. Payments & Security',
          paragraphs: [
            'Card payments are processed exclusively by Stripe. No card details are stored on our servers. Only a strictly necessary HttpOnly session cookie is used — no advertising trackers.',
          ],
        },
        {
          heading: '3. Your Rights',
          paragraphs: [
            `You may update your profile, unsubscribe from the newsletter, or permanently delete your account at any time from your Member Space, or by contacting ${SITE.email}.`,
          ],
        },
      ],
    },
  },
};
