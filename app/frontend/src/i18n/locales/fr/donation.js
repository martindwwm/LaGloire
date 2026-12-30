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
    payWithStripePrefix: 'Payer via Stripe —',
    conversionNotice: 'Montant débité via Stripe : {{charged}} (taux de référence BCE)',
    conversionLoading: 'Calcul de la conversion en cours…',
    registeredToast: 'Don enregistré (Réf. {{reference}})',
    checkoutSuccessToast: 'Paiement confirmé ! Merci pour votre don (Réf. {{reference}}).',
    checkoutPendingToast: 'Don enregistré, confirmation du paiement en cours (Réf. {{reference}}).',
    checkoutCancelledToast: 'Paiement annulé. Vous pouvez modifier votre don ou réessayer.',
    checkoutVerifyError: 'Impossible de vérifier le statut du paiement.',
    submitError: 'Impossible d’enregistrer le don.',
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
      sacrifice: {
        label: 'Sacrifice',
        description:
          'Acte de foi et de consécration particulière présenté devant le Seigneur.',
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
    sacrificeSubtypeLabel: 'Choisir le type de sacrifice :',
    sacrificeSubtypes: {
      redemption: {
        label: 'Sacrifice de rachat',
        shortLabel: 'De rachat',
        description:
          'Offrande présentée devant Dieu pour le rachat de son âme ou de sa famille et l’annulation de toute réclamation spirituelle.',
      },
      altar: {
        label: "Sacrifice d'autel",
        shortLabel: "D'autel",
        description:
          'Sacrifice d’alliance déposé sur l’autel pour sceller une prière ou un engagement devant Dieu.',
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
      paidMessage:
        'pour votre générosité. Votre paiement Stripe a bien été confirmé.',
      pendingMessage:
        'pour votre générosité. Votre paiement est en cours de confirmation.',
      genericMessage:
        'pour votre générosité. Votre don a bien été pris en compte.',
      returnHome: "Retourner à l'accueil",
      newDonation: 'Effectuer un autre don',
      refLabel: 'Référence',
      typeLabel: 'Type de don',
      amountFreqLabel: 'Montant & fréquence',
      chargedLabel: 'Montant débité (Stripe)',
      paymentLabel: 'Mode de règlement',
      taxLabel: 'Reçu fiscal (loi 1901)',
      taxYes: 'Demandé (66% déductible)',
      taxNo: 'Non demandé',
    },
    bankTransfer: {
      title: 'Coordonnées bancaires pour votre virement',
      subtitle: 'Indiquez impérativement la référence ci-dessous dans le motif du virement.',
      holderLabel: 'Titulaire',
      bankLabel: 'Banque',
      ibanLabel: 'IBAN',
      bicLabel: 'BIC / SWIFT',
      referenceLabel: 'Référence (motif)',
      copyBtn: 'Copier',
      copiedBtn: 'Copié ✓',
      closeBtn: 'Fermer',
      copiedToast: 'Copié dans le presse-papiers.',
      copyErrorToast: 'Impossible de copier automatiquement.',
      footnote:
        'Un e-mail récapitulatif avec ces coordonnées vous a également été envoyé. Votre don sera validé dès réception du virement sur le compte de l’association.',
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
