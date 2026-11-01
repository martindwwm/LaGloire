<?php

namespace App\Service\Youtube;

class YoutubeTitleTranslator
{
    public function __construct(
        private readonly YoutubeHttpClient $httpClient,
    ) {
    }

    public function enrichVideos(array $videos): array
    {
        foreach ($videos as &$video) {
            $frTitle = (string) ($video['title'] ?? '');
            $video['titleEn'] = $frTitle !== '' ? $this->translateToEnglish($frTitle) : '';
        }
        unset($video);

        return $videos;
    }

    public function translateToEnglish(string $text): string
    {
        $url = sprintf(
            'https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=en&dt=t&q=%s',
            urlencode($text)
        );

        $data = $this->httpClient->getJson($url);
        if (is_array($data) && isset($data[0]) && is_array($data[0])) {
            $translated = '';
            foreach ($data[0] as $segment) {
                if (isset($segment[0]) && is_string($segment[0])) {
                    $translated .= $segment[0];
                }
            }
            if ($translated !== '') {
                return str_ireplace(['La Gloire', 'LaGloire'], 'TheGlory', trim($translated));
            }
        }

        return $text;
    }
}
