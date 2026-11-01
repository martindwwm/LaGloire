<?php

namespace App\Service;

use App\Service\Youtube\YoutubeHttpClient;
use App\Service\Youtube\YoutubePublicFallback;
use App\Service\Youtube\YoutubeTitleTranslator;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\Cache\CacheInterface;
use Symfony\Contracts\Cache\ItemInterface;

class YoutubeService
{
    private const DEFAULT_HANDLE = 'lagloirealgtv';
    private const CHANNEL_URL = 'http://www.youtube.com/@lagloirealgtv';
    private const API_BASE = 'https://www.googleapis.com/youtube/v3';

    private string $apiKey;
    private string $channelHandle;
    private string $channelId;

    public function __construct(
        private readonly CacheInterface $cache,
        private readonly YoutubeHttpClient $httpClient,
        private readonly YoutubePublicFallback $publicFallback,
        private readonly YoutubeTitleTranslator $titleTranslator,
        #[Autowire('%env(default::YOUTUBE_API_KEY)%')]
        ?string $apiKey = null,
        #[Autowire('%env(default::YOUTUBE_CHANNEL_HANDLE)%')]
        ?string $channelHandle = null,
        #[Autowire('%env(default::YOUTUBE_CHANNEL_ID)%')]
        ?string $channelId = null,
    ) {
        $this->apiKey = trim((string) $apiKey);
        $handle = trim((string) $channelHandle);
        $this->channelHandle = ltrim($handle !== '' ? $handle : self::DEFAULT_HANDLE, '@');
        $this->channelId = trim((string) $channelId);
    }

    public function getLiveStatus(): array
    {
        return $this->cache->get('youtube_live_status_v1', function (ItemInterface $item): array {
            $item->expiresAfter(60);

            if ($this->apiKey !== '') {
                $apiStatus = $this->fetchLiveStatusViaApi();
                if ($apiStatus !== null) {
                    return $apiStatus;
                }
            }

            return $this->publicFallback->fetchLiveStatus($this->channelHandle);
        });
    }

    public function getLatestVideos(int $limit = 6): array
    {
        $cacheKey = sprintf('youtube_latest_videos_%d_v3', $limit);

        return $this->cache->get($cacheKey, function (ItemInterface $item) use ($limit): array {
            $item->expiresAfter(300);

            if ($this->apiKey !== '') {
                $apiVideos = $this->fetchVideosViaApi($limit);
                if (!empty($apiVideos)) {
                    return $this->titleTranslator->enrichVideos($apiVideos);
                }
            }

            $channelId = $this->resolveChannelId();
            $rssVideos = $channelId !== null
                ? $this->publicFallback->fetchVideosViaRss($channelId, $limit)
                : [];

            return $this->titleTranslator->enrichVideos($rssVideos);
        });
    }

    private function fetchLiveStatusViaApi(): ?array
    {
        $channelId = $this->resolveChannelId();
        if ($channelId === null) {
            return null;
        }

        $url = sprintf(
            '%s/search?part=snippet&channelId=%s&eventType=live&type=video&maxResults=1&key=%s',
            self::API_BASE,
            urlencode($channelId),
            urlencode($this->apiKey)
        );

        $data = $this->httpClient->getJson($url);
        if ($data === null || !isset($data['items']) || !is_array($data['items'])) {
            return null;
        }

        if (count($data['items']) > 0) {
            $liveItem = $data['items'][0];
            $videoId = $liveItem['id']['videoId'] ?? null;

            return [
                'isLive' => true,
                'videoId' => $videoId,
                'title' => $liveItem['snippet']['title'] ?? null,
                'url' => $videoId
                    ? sprintf('https://www.youtube.com/watch?v=%s', $videoId)
                    : self::CHANNEL_URL,
                'channelUrl' => self::CHANNEL_URL,
                'source' => 'youtube_api_v3',
            ];
        }

        return [
            'isLive' => false,
            'videoId' => null,
            'title' => null,
            'url' => self::CHANNEL_URL,
            'channelUrl' => self::CHANNEL_URL,
            'source' => 'youtube_api_v3',
        ];
    }

    private function fetchVideosViaApi(int $limit): array
    {
        $channelId = $this->resolveChannelId();
        if ($channelId === null || !str_starts_with($channelId, 'UC')) {
            return [];
        }

        $playlistUrl = sprintf(
            '%s/playlistItems?part=snippet&playlistId=%s&maxResults=%d&key=%s',
            self::API_BASE,
            urlencode('UU' . substr($channelId, 2)),
            $limit,
            urlencode($this->apiKey)
        );

        $playlistData = $this->httpClient->getJson($playlistUrl);
        if (empty($playlistData['items']) || !is_array($playlistData['items'])) {
            return [];
        }

        $videoIds = array_values(array_filter(array_map(
            static fn (array $item) => $item['snippet']['resourceId']['videoId'] ?? null,
            $playlistData['items']
        )));

        if (empty($videoIds)) {
            return [];
        }

        $durationsById = $this->fetchVideoDurations($videoIds);
        $videos = [];

        foreach ($playlistData['items'] as $index => $item) {
            $snippet = $item['snippet'] ?? [];
            $videoId = $snippet['resourceId']['videoId'] ?? null;
            if (!$videoId) {
                continue;
            }

            $videos[] = [
                'id' => 'yt-' . ($index + 1),
                'youtubeId' => $videoId,
                'title' => html_entity_decode((string) ($snippet['title'] ?? ''), ENT_QUOTES | ENT_HTML5, 'UTF-8'),
                'category' => 'YouTube',
                'duration' => $durationsById[$videoId] ?? 'HD',
                'publishedAt' => $snippet['publishedAt'] ?? null,
            ];
        }

        return $videos;
    }

    private function fetchVideoDurations(array $videoIds): array
    {
        $detailsUrl = sprintf(
            '%s/videos?part=contentDetails&id=%s&key=%s',
            self::API_BASE,
            urlencode(implode(',', $videoIds)),
            urlencode($this->apiKey)
        );

        $data = $this->httpClient->getJson($detailsUrl);
        if (empty($data['items']) || !is_array($data['items'])) {
            return [];
        }

        $durations = [];
        foreach ($data['items'] as $item) {
            $id = $item['id'] ?? null;
            $isoDuration = $item['contentDetails']['duration'] ?? null;
            if ($id && $isoDuration) {
                $durations[$id] = $this->formatIsoDuration($isoDuration);
            }
        }

        return $durations;
    }

    private function resolveChannelId(): ?string
    {
        if ($this->channelId !== '') {
            return $this->channelId;
        }

        return $this->cache->get('youtube_resolved_channel_id_v1', function (ItemInterface $item): ?string {
            $item->expiresAfter(86400);

            if ($this->apiKey !== '') {
                $url = sprintf(
                    '%s/channels?part=id&forHandle=%s&key=%s',
                    self::API_BASE,
                    urlencode($this->channelHandle),
                    urlencode($this->apiKey)
                );
                $data = $this->httpClient->getJson($url);
                $id = $data['items'][0]['id'] ?? null;
                if (is_string($id) && $id !== '') {
                    return $id;
                }
            }

            return $this->publicFallback->resolveChannelIdFromHandle($this->channelHandle);
        });
    }

    private function formatIsoDuration(string $isoDuration): string
    {
        try {
            $interval = new \DateInterval($isoDuration);
        } catch (\Exception) {
            return 'HD';
        }

        $hours = ($interval->d * 24) + $interval->h;

        return $hours > 0
            ? sprintf('%d:%02d:%02d', $hours, $interval->i, $interval->s)
            : sprintf('%02d:%02d', $interval->i, $interval->s);
    }
}
