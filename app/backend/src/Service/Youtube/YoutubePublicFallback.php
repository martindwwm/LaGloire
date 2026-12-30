<?php

namespace App\Service\Youtube;

class YoutubePublicFallback
{
    private const CHANNEL_URL = 'https://www.youtube.com/@lagloirealgtv';

    public function __construct(
        private readonly YoutubeHttpClient $httpClient,
    ) {
    }

    public function resolveChannelIdFromHandle(string $handle): ?string
    {
        $html = $this->httpClient->getText(sprintf('https://www.youtube.com/@%s', $handle));
        if ($html !== null && preg_match('/"externalId"\s*:\s*"(UC[a-zA-Z0-9_-]{22})"/', $html, $matches)) {
            return $matches[1];
        }

        return null;
    }

    public function fetchLiveStatus(string $handle): array
    {
        $livePageUrl = sprintf('https://www.youtube.com/@%s/live', $handle);
        $html = $this->httpClient->getText($livePageUrl);

        if ($html !== null && preg_match('/"isLive"\s*:\s*true/', $html)) {
            $videoId = null;
            if (preg_match('/"videoDetails"\s*:\s*\{[^}]*"videoId"\s*:\s*"([a-zA-Z0-9_-]{11})"/', $html, $matches)) {
                $videoId = $matches[1];
            }

            return [
                'isLive' => true,
                'videoId' => $videoId,
                'title' => null,
                'url' => $videoId
                    ? sprintf('https://www.youtube.com/watch?v=%s', $videoId)
                    : $livePageUrl,
                'channelUrl' => self::CHANNEL_URL,
                'source' => 'public_page',
            ];
        }

        return [
            'isLive' => false,
            'videoId' => null,
            'title' => null,
            'url' => self::CHANNEL_URL . '/streams',
            'channelUrl' => self::CHANNEL_URL,
            'source' => 'public_page',
        ];
    }

    public function fetchVideosViaRss(string $channelId, int $limit): array
    {
        $rssUrl = sprintf('https://www.youtube.com/feeds/videos.xml?channel_id=%s', urlencode($channelId));
        $xmlString = $this->httpClient->getText($rssUrl);
        if ($xmlString === null) {
            return [];
        }

        $xml = @simplexml_load_string($xmlString);
        if ($xml === false || !isset($xml->entry)) {
            return [];
        }

        $videos = [];
        $index = 0;

        foreach ($xml->entry as $entry) {
            if ($index >= $limit) {
                break;
            }

            $ytNs = $entry->children('http://www.youtube.com/xml/schemas/2015');
            $videoId = isset($ytNs->videoId) ? (string) $ytNs->videoId : '';
            if ($videoId === '') {
                continue;
            }

            $videos[] = [
                'id' => 'yt-' . ($index + 1),
                'youtubeId' => $videoId,
                'title' => (string) $entry->title,
                'category' => 'YouTube',
                'duration' => 'HD',
                'publishedAt' => isset($entry->published) ? (string) $entry->published : null,
            ];
            $index++;
        }

        return $videos;
    }
}
