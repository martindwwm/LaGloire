<?php

namespace App\Service;

use App\Service\Youtube\YoutubeApiClient;
use App\Service\Youtube\YoutubePublicFallback;
use App\Service\Youtube\YoutubeTitleTranslator;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Contracts\Cache\CacheInterface;
use Symfony\Contracts\Cache\ItemInterface;

class YoutubeService
{
    private const DEFAULT_HANDLE = 'lagloirealgtv';

    private string $apiKey;
    private string $channelHandle;
    private string $channelId;

    public function __construct(
        private readonly CacheInterface $cache,
        private readonly YoutubeApiClient $apiClient,
        private readonly YoutubePublicFallback $publicFallback,
        private readonly YoutubeTitleTranslator $titleTranslator,
        #[Autowire('%env(default::YOUTUBE_API_KEY)%')] ?string $apiKey = null,
        #[Autowire('%env(default::YOUTUBE_CHANNEL_HANDLE)%')] ?string $channelHandle = null,
        #[Autowire('%env(default::YOUTUBE_CHANNEL_ID)%')] ?string $channelId = null,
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

            if ($this->apiKey !== '' && ($channelId = $this->resolveChannelId()) !== null) {
                $apiStatus = $this->apiClient->fetchLiveStatus($channelId, $this->apiKey);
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

            $channelId = $this->resolveChannelId();
            if ($channelId === null) {
                return [];
            }

            if ($this->apiKey !== '') {
                $apiVideos = $this->apiClient->fetchVideos($channelId, $limit, $this->apiKey);
                if (!empty($apiVideos)) {
                    return $this->titleTranslator->enrichVideos($apiVideos);
                }
            }

            return $this->titleTranslator->enrichVideos(
                $this->publicFallback->fetchVideosViaRss($channelId, $limit)
            );
        });
    }

    private function resolveChannelId(): ?string
    {
        if ($this->channelId !== '') {
            return $this->channelId;
        }

        return $this->cache->get('youtube_resolved_channel_id_v1', function (ItemInterface $item): ?string {
            $item->expiresAfter(86400);

            if ($this->apiKey !== '') {
                $id = $this->apiClient->resolveChannelId($this->channelHandle, $this->apiKey);
                if ($id !== null) {
                    return $id;
                }
            }

            return $this->publicFallback->resolveChannelIdFromHandle($this->channelHandle);
        });
    }
}
