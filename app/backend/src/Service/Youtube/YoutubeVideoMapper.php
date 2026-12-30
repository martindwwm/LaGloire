<?php

namespace App\Service\Youtube;

/**
 * Transformation pure des payloads YouTube Data API v3 en structures de vidéos normalisées.
 */
class YoutubeVideoMapper
{
    /**
     * @param array<int, array<string, mixed>> $playlistItems
     * @return list<string>
     */
    public function extractVideoIds(array $playlistItems): array
    {
        return array_values(array_filter(array_map(
            static fn (array $item) => $item['snippet']['resourceId']['videoId'] ?? null,
            $playlistItems
        )));
    }

    /**
     * @param array<int, array<string, mixed>> $playlistItems
     * @param array<string, string> $durationsById
     * @return list<array<string, mixed>>
     */
    public function mapPlaylistItems(array $playlistItems, array $durationsById): array
    {
        $videos = [];

        foreach ($playlistItems as $index => $item) {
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

    /**
     * @param array<int, array<string, mixed>> $videoDetailItems
     * @return array<string, string>
     */
    public function mapDurations(array $videoDetailItems): array
    {
        $durations = [];
        foreach ($videoDetailItems as $item) {
            $id = $item['id'] ?? null;
            $isoDuration = $item['contentDetails']['duration'] ?? null;
            if ($id && $isoDuration) {
                $durations[$id] = $this->formatIsoDuration($isoDuration);
            }
        }

        return $durations;
    }

    public function formatIsoDuration(string $isoDuration): string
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
