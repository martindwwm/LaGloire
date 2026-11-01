# Documentation de l'API REST (`app/backend`)

Tous les endpoints de l'API Symfony sont préfixés par `/api` et renvoient des réponses au format JSON.

---

## 1. Santé du service

### `GET /api/ping`

Vérifie que le backend Symfony répond correctement.

**Réponse `200 OK` :**

```json
{
  "status": "ok",
  "message": "pong",
  "timestamp": "2026-11-01T14:00:00+00:00"
}
```

---

## 2. Statut du Direct YouTube (`@lagloirealgtv`)

### `GET /api/live/status`

Indique si la chaîne YouTube officielle `@lagloirealgtv` est actuellement en diffusion en direct. Résultat mis en cache pendant **120 secondes**.

**Réponse `200 OK` (hors direct) :**

```json
{
  "isLive": false,
  "liveUrl": "https://www.youtube.com/@lagloirealgtv",
  "title": null,
  "videoId": null,
  "thumbnail": null,
  "channelUrl": "https://www.youtube.com/@lagloirealgtv",
  "updatedAt": "2026-11-01T14:00:00+00:00"
}
```

**Réponse `200 OK` (en direct) :**

```json
{
  "isLive": true,
  "liveUrl": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  "title": "Culte & Enseignement en direct",
  "videoId": "XXXXXXXXXXX",
  "thumbnail": "https://i.ytimg.com/vi/XXXXXXXXXXX/hqdefault.jpg",
  "channelUrl": "https://www.youtube.com/@lagloirealgtv",
  "updatedAt": "2026-11-01T14:00:00+00:00"
}
```

---

## 3. Dernières vidéos YouTube (`@lagloirealgtv`)

### `GET /api/youtube/videos`

Retourne les dernières vidéos publiées sur la chaîne `@lagloirealgtv`, avec leurs métadonnées et la traduction anglaise du titre (`titleEn`). Résultat mis en cache pendant **15 minutes** (900 secondes).

**Paramètres de requête (Query Parameters) :**

| Paramètre | Type | Défaut | Contraintes | Description |
|-----------|------|--------|-------------|-------------|
| `limit` | `int` | `6` | `1` à `12` | Nombre maximum de vidéos à retourner |

**Exemple d'appel :**

```http
GET /api/youtube/videos?limit=6
```

**Réponse `200 OK` :**

```json
{
  "channelUrl": "https://www.youtube.com/@lagloirealgtv",
  "videos": [
    {
      "id": "yt-1",
      "youtubeId": "XXXXXXXXXXX",
      "title": "Titre original de la vidéo en français",
      "titleEn": "Translated video title in English",
      "duration": "24:15",
      "views": "4,2 k",
      "publishedAt": "2026-10-28T18:30:00+00:00",
      "thumbnail": "https://i.ytimg.com/vi/XXXXXXXXXXX/hqdefault.jpg",
      "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    }
  ],
  "updatedAt": "2026-11-01T14:00:00+00:00"
}
```
