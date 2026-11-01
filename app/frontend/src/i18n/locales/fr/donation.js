export const frDonation = {
  donationPage: {
    tag: "SOUTENIR L'ŒUVRE",
    title: 'Faire un don à LaGloire',
    subtitle:
      "Nous vous remercions chaleureusement pour chaque don apporté à l'œuvre. Que le Seigneur vous bénisse abondamment et vous le rende au centuple.",
    backHome: "← Retour à l'accueil",
    step1Title: '1. Type de don souhaité',
    step2Title: '2. Fréquence, devise & montant',
    currencyAria: 'Choisir la devise',
    step3Title: '3. Mode de règlement souhaité',
    step4Title: '4. Informations du donateur',
    otherAmountPlaceholder: 'Autre',
    amountRequired: 'Veuillez indiquer le montant de votre don.',
    amountMinPrefix: 'Le montant minimum est de 1',
    amountMax: 'Pour un don supérieur, contactez-nous directement.',
    fullNameLabel: 'Nom et prénom',
    anonymousDonor: 'Donateur anonyme',
    fullNamePlaceholder: 'Votre nom et prénom',
    fullNameRequired: 'Veuillez indiquer votre nom complet.',
    phoneLabel: 'Téléphone (facultatif)',
    phonePlaceholder: 'Votre numéro',
    phoneInvalid: 'Numéro de téléphone invalide.',
    emailLabel: 'Adresse email (pour la confirmation et le reçu) *',
    emailPlaceholder: 'votre.adresse@email.fr',
    emailRequired: 'Veuillez renseigner votre adresse email.',
    emailInvalid: 'Veuillez saisir une adresse email valide.',
    taxReceiptLabel: 'Reçu fiscal (66% déductible)',
    anonymousLabel: 'Don anonyme',
    addressLabel: 'Adresse postale *',
    addressPlaceholder: 'Numéro et rue',
    addressRequired: "L'adresse est requise pour éditer le reçu fiscal.",
    cityLabel: 'Code postal & Ville *',
    cityPlaceholder: 'Ex : 75010 Paris',
    cityRequired: 'Veuillez indiquer votre code postal et votre ville.',
    prayerLabel: 'Intention de prière ou message (optionnel)',
    prayerPlaceholder:
      "Confiez-nous un sujet de prière, d'action de grâce ou un mot pour l'équipe...",
    prayerMax: 'Votre message ne peut pas dépasser 1000 caractères.',
    summaryPaymentPrefix: 'Règlement par',
    submitPrefix: 'Valider —',
    types: {
      tithe: {
        label: 'Dîme',
        description:
          'Contribution régulière dédiée à soutenir fidèlement l’œuvre et le déploiement des missions de l’association.',
      },
      offering: {
        label: 'Offrande',
        description:
          'Don libre apporté avec joie et bienveillance, selon ce que chacun a résolu dans son cœur.',
      },
      thanksgiving: {
        label: 'Action de grâce',
        description:
          'Don de reconnaissance pour témoigner d’un bienfait, d’une bénédiction ou d’un exaucement.',
      },
      seed_mission: {
        label: 'Semence & Missions',
        description:
          'Soutien direct à la distribution de supports bibliques, aux marches d’évangélisation et aux projets de construction.',
      },
      almsgiving: {
        label: 'Aumône & Solidarité',
        description:
          'Aide matérielle et soutien fraternel destinés aux personnes et familles en difficulté.',
      },
    },
    frequencies: {
      single: 'Don unique',
      once: 'Don ponctuel',
      monthly: 'Engagement mensuel',
    },
    payments: {
      card: 'Carte bancaire',
      transfer: 'Virement bancaire',
      paypal: 'PayPal',
    },
    currencies: {
      EUR: 'EUR (€) — Euro',
      USD: 'USD ($) — Dollar US',
      XAF: 'XAF (FCFA) — Franc CFA (CEMAC)',
      XOF: 'XOF (FCFA) — Franc CFA (UEMOA)',
      CAD: 'CAD ($ CA) — Dollar canadien',
      CHF: 'CHF — Franc suisse',
      GBP: 'GBP (£) — Livre sterling',
    },
    success: {
      title: 'Que le Seigneur vous bénisse !',
      dearBenefactor: 'cher bienfaiteur',
      thankYou: 'Merci',
      messageMiddle:
        'pour votre générosité. Le récapitulatif et les instructions de règlement ont été préparés pour',
      returnHome: "Retourner à l'accueil",
      newDonation: 'Effectuer un autre don',
      refLabel: 'Référence',
      typeLabel: 'Type de don',
      amountFreqLabel: 'Montant & fréquence',
      paymentLabel: 'Mode de règlement',
      taxLabel: 'Reçu fiscal (loi 1901)',
      taxYes: 'Demandé (66% déductible)',
      taxNo: 'Non demandé',
    },
    trust: [
      {
        id: 'security',
        title: 'Paiement 100 % sécurisé',
        description:
          'Transactions chiffrées SSL/TLS 256 bits et authentification 3D Secure.',
      },
      {
        id: 'tax',
        title: 'Déduction fiscale de 66 %',
        description:
          'Association loi 1901 : un reçu fiscal officiel vous est adressé automatiquement.',
      },
      {
        id: 'transparency',
        title: 'Affectation transparente',
        description:
          'Chaque don finance directement les missions d’évangélisation et les supports bibliques.',
      },
      {
        id: 'privacy',
        title: 'Confidentialité garantie',
        description:
          'Vos coordonnées sont strictement protégées (RGPD) et ne sont jamais partagées.',
      },
    ],
  },
};
