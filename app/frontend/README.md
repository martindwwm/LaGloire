# LaGloire – Frontend (React 19 + Vite 8)

Application monopage (SPA) de **LaGloire** (`TheGlory` en anglais), construite avec **React 19**, **Vite 8**, **React Router 7**, **Framer Motion**, **React Hook Form** et **i18next**.

## Architecture des dossiers (`src/`)

```text
src/
├── api/
│   └── client.js                     # Client HTTP Axios préconfiguré (/api)
├── components/
│   ├── common/
│   │   ├── Button/                   # Bouton réutilisable (variantes gold, outline, ghost)
│   │   ├── FormField/                # Champ de formulaire unifié (label + input/textarea + erreur)
│   │   ├── Reveal/                   # Animations d'apparition au scroll (Framer Motion)
│   │   └── SectionHeader/            # En-tête standardisé des sections (badge, titre, sous-titre)
│   ├── layout/
│   │   ├── MainLayout.jsx            # Layout principal avec Navbar, Footer et indicateur Live
│   │   ├── Navbar.jsx                # Navigation sticky, sélecteur FR/EN, badge Live YouTube
│   │   └── Footer.jsx                # Pied de page complet (navigation, réseaux, légal)
│   └── membership/
│       ├── MembershipModal.jsx       # Modale de demande d'adhésion (lazy-loadée)
│       └── MembershipFormFields.jsx  # Champs du formulaire d'adhésion (React Hook Form)
├── config/
│   └── site.js                       # Constantes globales, liens de navigation et URLs sociales
├── hooks/
│   ├── useDocumentMeta.js            # Mise à jour dynamique du <title> et meta description
│   ├── useLiveStatus.js              # Polling du statut direct YouTube (/api/live/status)
│   └── useYoutubeVideos.js           # Chargement des 6 dernières vidéos (/api/youtube/videos?limit=6)
├── i18n/
│   ├── index.js                      # Initialisation i18next (FR par défaut, EN supporté)
│   └── locales/
│       ├── fr.js / en.js             # Points d'entrée assemblant les domaines de traduction
│       ├── fr/                       # Traductions françaises découpées par domaine
│       │   ├── heroAndNav.js
│       │   ├── sections.js
│       │   ├── formsAndFooter.js
│       │   └── donation.js
│       └── en/                       # Traductions anglaises (LaGloire → TheGlory)
│           ├── heroAndNav.js
│           ├── sections.js
│           ├── formsAndFooter.js
│           └── donation.js
├── pages/
│   ├── Home/
│   │   ├── HomePage.jsx              # Assemblage des sections de la page d'accueil
│   │   ├── HomePage.module.css       # Styles partagés de la page d'accueil (boutons or, grille)
│   │   └── sections/                 # Sections découplées avec leur propre CSS Module
│   │       ├── HeroSection.jsx + HeroSection.module.css
│   │       ├── HeroCarouselRow.jsx + HeroCarouselRow.module.css
│   │       ├── AboutSection.jsx + AboutSection.module.css
│   │       ├── ObjectivesSection.jsx + ObjectivesSection.module.css
│   │       ├── YoutubeSection.jsx + YoutubeVideoCard.jsx + YoutubeChannelBanner.jsx + YoutubeSection.module.css
│   │       ├── MembershipSection.jsx + MembershipSection.module.css
│   │       ├── FaqSection.jsx + FaqSection.module.css
│   │       └── ContactSection.jsx + ContactForm.jsx + ContactSection.module.css
│   ├── Donation/
│   │   ├── DonationPage.jsx          # Page dédiée /faire-un-don (lazy-loadée)
│   │   ├── useDonationForm.js        # Logique métier et validation React Hook Form du don
│   │   ├── DonationLeftColumn.jsx + DonationLeftColumn.module.css
│   │   ├── DonationRightColumn.jsx + DonationTypeSelector.jsx + DonationAmountSelector.jsx
│   │   ├── DonationSuccessView.jsx + DonationSuccessView.module.css
│   │   └── DonationTrustBanner.jsx + DonationTrustBanner.module.css
│   └── NotFound/
│       └── NotFoundPage.jsx          # Page 404 localisée
└── styles/
    ├── variables.css                 # Tokens de design (couleurs sacrées, typographies, ombres)
    ├── reset.css                     # Reset CSS moderne
    └── global.css                    # Utilitaires globaux et animations
```

## Conventions de développement

1. **Modularité CSS** : Chaque section ou composant complexe possède son propre fichier `*.module.css` afin d'éviter les fichiers de style monolithiques.
2. **Formulaires (`react-hook-form`)** :
   - Tous les formulaires (`ContactForm`, `MembershipModal`, `DonationPage`) utilisent `useForm` (et `useWatch` lorsque nécessaire pour la compatibilité React Compiler).
   - Utiliser le composant `<FormField>` (`src/components/common/FormField/FormField.jsx`) pour afficher un champ avec son label, son état d'erreur et son message de validation.
   - Les `<textarea>` ont tous `resize: none` afin de préserver l'intégrité de la mise en page.
3. **Internationalisation (`i18n`)** :
   - Aucune chaîne visible par l'utilisateur ne doit être codée en dur dans les composants.
   - Ajouter toute nouvelle clé dans le sous-fichier correspondant de `src/i18n/locales/fr/` et `src/i18n/locales/en/`.

## Commandes de vérification

Depuis la racine du projet (via Docker) :

```bash
# Linter Oxlint (0 erreur, 0 warning attendu)
docker exec laglre_frontend npx oxlint src

# Build de production Vite
docker exec laglre_frontend npm run build
```
