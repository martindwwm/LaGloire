<?php

namespace App\Service\Youtube;

/**
 * Client dédié aux appels YouTube Data API v3 (statut live, playlist d'uploads, durées).
 */
class YoutubeApiClient
{
    private const API_BASE = 'https://www.googleapis.com/youtube/v3';
    private const CHANNEL_URL = 'https://www.youtube.com/@lagloirealgtv';

    public function __construct(
        private readonly YoutubeHttpClient $httpClient,
        private readonly YoutubeVideoMapper $videoMapper,
    ) {
    }

    public function resolveChannelId(string $handle, string $apiKey): ?string
    {
        $url = sprintf('%s/channels?part=id&forHandle=%s&key=%s', self::API_BASE, urlencode($handle), urlencode($apiKey));
        $data = $this->httpClient->getJson($url);
        $id = $data['items'][0]['id'] ?? null;

        return is_string($id) && $id !== '' ? $id : null;
    }

    public function fetchLiveStatus(string $channelId, string $apiKey): ?array
    {
        $url = sprintf(
            '%s/search?part=snippet&channelId=%s&eventType=live&type=video&maxResults=1&key=%s',
            self::API_BASE,
            urlencode($channelId),
            urlencode($apiKey)
        );

        $data = $this->httpClient->getJson($url);
        if ($data === null || !isset($data['items']) || !is_array($data['items'])) {
            return null;
        }

        $liveItem = $data['items'][0] ?? null;
        $videoId = $liveItem['id']['videoId'] ?? null;

        return [
            'isLive' => $liveItem !== null,
            'videoId' => $videoId,
            'title' => $liveItem['snippet']['title'] ?? null,
            'url' => $videoId ? sprintf('https://www.youtube.com/watch?v=%s', $videoId) : self::CHANNEL_URL,
            'channelUrl' => self::CHANNEL_URL,
            'source' => 'youtube_api_v3',
        ];
    }

    public function fetchVideos(string $channelId, int $limit, string $apiKey): array
    {
        if (!str_starts_with($channelId, 'UC')) {
            return [];
        }

        $playlistUrl = sprintf(
            '%s/playlistItems?part=snippet&playlistId=%s&maxResults=%d&key=%s',
            self::API_BASE,
            urlencode('UU' . substr($channelId, 2)),
            $limit,
            urlencode($apiKey)
        );

        $playlistData = $this->httpClient->getJson($playlistUrl);
        if (empty($playlistData['items']) || !is_array($playlistData['items'])) {
            return [];
        }

        $videoIds = $this->videoMapper->extractVideoIds($playlistData['items']);
        if (empty($videoIds)) {
            return [];
        }

        $durationsById = $this->fetchVideoDurations($videoIds, $apiKey);

        return $this->videoMapper->mapPlaylistItems($playlistData['items'], $durationsById);
    }

    private function fetchVideoDurations(array $videoIds, string $apiKey): array
    {
        $detailsUrl = sprintf(
            '%s/videos?part=contentDetails&id=%s&key=%s',
            self::API_BASE,
            urlencode(implode(',', $videoIds)),
            urlencode($apiKey)
        );

        $data = $this->httpClient->getJson($detailsUrl);

        return !empty($data['items']) && is_array($data['items'])
            ? $this->videoMapper->mapDurations($data['items'])
            : [];
    }
}
