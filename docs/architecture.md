# Architecture de l'application LaGloire

Ce document décrit l'architecture technique du projet **LaGloire** (`TheGlory` en anglais), ses composants principaux et les choix de conception appliqués sur le frontend et le backend.

---

## 1. Vue d'ensemble

L'application repose sur une architecture **conteneurisée Docker** séparant clairement le frontend (SPA React) et le backend (API Symfony), exposés derrière un reverse proxy **Nginx** :

```mermaid
flowchart LR
    Browser["Navigateur (React SPA)"] -->|GET /api/*| Nginx["Nginx (Port 80)"]
    Browser -->|HMR Dev :5173| Vite["Vite Dev Server"]
    Nginx -->|FastCGI :9000| PHP["Symfony 7 / PHP 8.2"]
    PHP -->|Cache| Redis["Redis / Cache Symfony"]
    PHP -->|Doctrine| MySQL["MySQL 8.0"]
    PHP -->|HTTPS| YouTube["YouTube Data API v3 / Flux RSS @lagloirealgtv"]
```

---

## 2. Architecture Backend (`app/backend/`)

Le backend est une API stateless sous **Symfony 7.4** et **PHP 8.2**.

### Structure des services et contrôleurs

```text
app/backend/src/
├── Controller/
│   ├── ApiController.php             # Endpoint de santé (/api/ping)
│   └── YoutubeController.php         # Endpoints YouTube (/api/live/status, /api/youtube/videos)
└── Service/
    ├── YoutubeService.php            # Orchestrateur principal (Cache + API v3 + Fallback)
    └── Youtube/
        ├── YoutubeHttpClient.php     # Client HTTP encapsulant Symfony HttpClientInterface
        ├── YoutubePublicFallback.php # Résolution du channelId, statut live et flux RSS XML
        └── YoutubeTitleTranslator.php# Traduction FR → EN des titres et remplacement LaGloire → TheGlory
```

### Stratégie hybride YouTube (`YoutubeService`)

Pour garantir que le site affiche toujours les dernières vidéos et le statut direct de la chaîne officielle `http://www.youtube.com/@lagloirealgtv` :

1. **Mode YouTube Data API v3** (prioritaire si `YOUTUBE_API_KEY` est renseignée) :
   - Résout l'identifiant de chaîne via `forHandle=lagloirealgtv` (mis en cache 24h).
   - Vérifie si un direct est actif via `search?eventType=live&type=video` (cache 2 min).
   - Récupère les dernières vidéos via la playlist `uploads` de la chaîne et les détails `videos?part=snippet,contentDetails,statistics` (durée ISO 8601 formatée et nombre de vues, cache 15 min).
2. **Mode Fallback Public sans clé API** (`YoutubePublicFallback`) :
   - Si aucune clé `YOUTUBE_API_KEY` n'est définie ou si le quota API est dépassé, le service interroge la page publique `/@lagloirealgtv/live` pour détecter une diffusion en cours (`isLiveNow`) et lit le flux XML officiel YouTube (`https://www.youtube.com/feeds/videos.xml?channel_id=...`) pour récupérer les 6 dernières vidéos.
3. **Traduction automatique des titres (`YoutubeTitleTranslator`)** :
   - Chaque vidéo retournée par l'API est enrichie d'un champ `titleEn` mis en cache 7 jours, permettant au frontend d'afficher des titres traduits en anglais lorsque l'utilisateur bascule la langue sur `EN`.
   - Note : en développement, la traduction s'appuie sur l'endpoint public Google Translate (`translate_a/single`) ; pour un déploiement à fort trafic, il est recommandé de brancher l'API officielle Google Cloud Translation ou DeepL dans `YoutubeTitleTranslator`.

---

## 3. Architecture Frontend (`app/frontend/`)

Le frontend est une Single Page Application **React 19** bundlée par **Vite 8** et stylisée via **CSS Modules** + variables CSS globales (`src/styles/variables.css`).

### Principes d'architecture

- **Découpage par section et par responsabilité** :
  - Chaque section de la page d'accueil (`HeroSection`, `AboutSection`, `ObjectivesSection`, `YoutubeSection`, `MembershipSection`, `FaqSection`, `ContactSection`) possède son propre composant et son propre fichier `*.module.css`.
  - Les composants riches sont subdivisés en sous-composants dédiés (ex. `YoutubeVideoCard` et `YoutubeChannelBanner` pour la section YouTube ; `DonationTypeSelector`, `DonationAmountSelector`, `DonationLeftColumn`, `DonationRightColumn` pour la page de don).
- **Chargement différé (`React.lazy` & `Suspense`)** :
  - `DonationPage` (`/faire-un-don`) et `MembershipModal` sont chargées à la demande pour réduire le poids du bundle initial.
- **Gestion unifiée des formulaires** :
  - Tous les formulaires utilisent `react-hook-form` (`useForm`, `useWatch`) et le composant générique `<FormField>` (`src/components/common/FormField/FormField.jsx`).
- **Internationalisation modulaire (`src/i18n/`)** :
  - Les dictionnaires `fr` et `en` sont découpés en 4 fichiers thématiques (`heroAndNav.js`, `sections.js`, `formsAndFooter.js`, `donation.js`) pour rester lisibles et faciles à maintenir.
