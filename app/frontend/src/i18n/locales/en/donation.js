export const enDonation = {
  donationPage: {
    tag: 'SUPPORT THE WORK',
    title: 'Make a donation to TheGlory',
    subtitle:
      'We warmly thank you for every gift brought to the ministry. May the Lord bless you abundantly and repay you a hundredfold.',
    backHome: '← Back to home',
    step1Title: '1. Desired type of gift',
    step2Title: '2. Frequency, currency & amount',
    currencyAria: 'Select currency',
    step3Title: '3. Preferred payment method',
    step4Title: '4. Donor information',
    otherAmountPlaceholder: 'Other',
    amountRequired: 'Please enter your donation amount.',
    amountMinPrefix: 'Minimum amount is 1',
    amountMax: 'For a larger donation, please contact us directly.',
    fullNameLabel: 'Full name',
    anonymousDonor: 'Anonymous donor',
    fullNamePlaceholder: 'Your first and last name',
    fullNameRequired: 'Please enter your full name.',
    phoneLabel: 'Phone (optional)',
    phonePlaceholder: 'Your phone number',
    phoneInvalid: 'Invalid phone number.',
    emailLabel: 'Email address (for confirmation and receipt) *',
    emailPlaceholder: 'your.email@domain.com',
    emailRequired: 'Please enter your email address.',
    emailInvalid: 'Please enter a valid email address.',
    taxReceiptLabel: 'Tax receipt (66% deductible)',
    anonymousLabel: 'Anonymous gift',
    addressLabel: 'Street address *',
    addressPlaceholder: 'Street number and name',
    addressRequired: 'Address is required to issue a tax receipt.',
    cityLabel: 'Postal code & City *',
    cityPlaceholder: 'e.g. 75010 Paris',
    cityRequired: 'Please enter your postal code and city.',
    prayerLabel: 'Prayer intention or message (optional)',
    prayerPlaceholder:
      'Share a prayer request, thanksgiving note, or a word for the team...',
    prayerMax: 'Your message cannot exceed 1000 characters.',
    summaryPaymentPrefix: 'Payment via',
    submitPrefix: 'Confirm —',
    types: {
      tithe: {
        label: 'Tithe',
        description:
          'Regular contribution dedicated to faithfully supporting the ministry and expanding the association’s missions.',
      },
      offering: {
        label: 'Offering',
        description:
          'Freewill gift brought with joy and kindness, as each one has decided in their heart.',
      },
      thanksgiving: {
        label: 'Thanksgiving',
        description:
          'Gift of gratitude to testify to a blessing, grace, or answered prayer.',
      },
      seed_mission: {
        label: 'Seed & Missions',
        description:
          'Direct support for distributing Bibles, evangelization walks, and building projects.',
      },
      almsgiving: {
        label: 'Almsgiving & Solidarity',
        description:
          'Material aid and fraternal support for individuals and families in need.',
      },
    },
    frequencies: {
      single: 'Single gift',
      once: 'One-time gift',
      monthly: 'Monthly commitment',
    },
    payments: {
      card: 'Credit card',
      transfer: 'Bank transfer',
      paypal: 'PayPal',
    },
    currencies: {
      EUR: 'EUR (€) — Euro',
      USD: 'USD ($) — US Dollar',
      XAF: 'XAF (FCFA) — CFA Franc (CEMAC)',
      XOF: 'XOF (FCFA) — CFA Franc (WAEMU)',
      CAD: 'CAD ($ CA) — Canadian Dollar',
      CHF: 'CHF — Swiss Franc',
      GBP: 'GBP (£) — British Pound',
    },
    success: {
      title: 'May the Lord bless you!',
      dearBenefactor: 'dear benefactor',
      thankYou: 'Thank you',
      messageMiddle:
        'for your generosity. The summary and payment instructions have been prepared for',
      returnHome: 'Return to home',
      newDonation: 'Make another donation',
      refLabel: 'Reference',
      typeLabel: 'Gift type',
      amountFreqLabel: 'Amount & frequency',
      paymentLabel: 'Payment method',
      taxLabel: 'Tax receipt (1901 Act)',
      taxYes: 'Requested (66% deductible)',
      taxNo: 'Not requested',
    },
    trust: [
      {
        id: 'security',
        title: '100% Secure Payment',
        description:
          '256-bit SSL/TLS encrypted transactions and 3D Secure authentication.',
      },
      {
        id: 'tax',
        title: '66% Tax Deduction',
        description:
          '1901 Act non-profit: an official tax receipt is sent to you automatically.',
      },
      {
        id: 'transparency',
        title: 'Transparent Allocation',
        description:
          'Every gift directly funds evangelization missions and biblical materials.',
      },
      {
        id: 'privacy',
        title: 'Guaranteed Privacy',
        description:
          'Your personal data is strictly protected (GDPR) and never shared.',
      },
    ],
  },
};
