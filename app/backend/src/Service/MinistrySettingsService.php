<?php

declare(strict_types=1);

namespace App\Service;

use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Persiste les paramètres éditoriaux du ministère (ex. Parole d'encouragement)
 * dans un fichier JSON léger sans nécessiter de migration SQL.
 */
final class MinistrySettingsService
{
    private readonly string $filePath;

    public function __construct(
        #[Autowire('%kernel.project_dir%')] string $projectDir,
    ) {
        $varDir = $projectDir.'/var';
        $this->filePath = is_dir($varDir) && is_writable($varDir)
            ? $varDir.'/ministry_settings.json'
            : sys_get_temp_dir().'/lagloire_ministry_settings.json';
    }

    /**
     * @return array{fr: string, en: string}
     */
    public function getDailyWord(): array
    {
        $defaults = [
            'fr' => '« Dieu n’oublie ni votre œuvre ni l’amour montré pour son nom. » — Hébreux 6:10',
            'en' => '“God will not forget your work and the love you have shown him.” — Hebrews 6:10',
        ];

        if (!is_file($this->filePath)) {
            return $defaults;
        }

        $raw = @file_get_contents($this->filePath);
        $decoded = is_string($raw) ? json_decode($raw, true) : null;
        if (!is_array($decoded)) {
            return $defaults;
        }

        return [
            'fr' => trim((string) ($decoded['fr'] ?? '')) ?: $defaults['fr'],
            'en' => trim((string) ($decoded['en'] ?? '')) ?: $defaults['en'],
        ];
    }

    /**
     * @param array{fr?: string, en?: string} $payload
     * @return array{fr: string, en: string}
     */
    public function saveDailyWord(array $payload): array
    {
        $current = $this->getDailyWord();
        $next = [
            'fr' => trim((string) ($payload['fr'] ?? '')) ?: $current['fr'],
            'en' => trim((string) ($payload['en'] ?? '')) ?: $current['en'],
        ];

        @file_put_contents($this->filePath, json_encode($next, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return $next;
    }
}
