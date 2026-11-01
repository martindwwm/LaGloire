<?php

namespace App\Service\Youtube;

class YoutubeHttpClient
{
    public function getJson(string $url): ?array
    {
        $raw = $this->getText($url);
        if ($raw === null) {
            return null;
        }

        $decoded = json_decode($raw, true);

        return is_array($decoded) ? $decoded : null;
    }

    public function getText(string $url): ?string
    {
        $context = stream_context_create([
            'http' => [
                'method' => 'GET',
                'timeout' => 5,
                'ignore_errors' => true,
                'header' => implode("\r\n", [
                    'User-Agent: Mozilla/5.0 (compatible; LaGloireBot/1.0)',
                    'Accept-Language: fr-FR,fr;q=0.9,en;q=0.8',
                ]),
            ],
        ]);

        $result = @file_get_contents($url, false, $context);

        return is_string($result) && $result !== '' ? $result : null;
    }
}
