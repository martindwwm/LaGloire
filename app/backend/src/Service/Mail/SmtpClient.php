<?php

declare(strict_types=1);

namespace App\Service\Mail;

use Symfony\Component\DependencyInjection\Attribute\Autowire;

/**
 * Client SMTP léger compatible Mailpit (`smtp://mailpit:1025`) et serveurs SMTP standards.
 * Envoie des e-mails `multipart/alternative` (texte + HTML) encodés en UTF-8.
 */
final class SmtpClient
{
    private readonly string $host;
    private readonly int $port;
    private readonly string $fromEmail;
    private readonly string $fromName;

    public function __construct(
        #[Autowire('%env(default::MAILER_DSN)%')] ?string $mailerDsn = null,
        #[Autowire('%env(default::MAIL_FROM)%')] ?string $mailFrom = null,
    ) {
        $dsn = trim((string) $mailerDsn) ?: 'smtp://mailpit:1025';
        $parts = parse_url($dsn) ?: [];
        $this->host = (string) ($parts['host'] ?? 'mailpit');
        $this->port = (int) ($parts['port'] ?? 1025);
        $this->fromEmail = trim((string) $mailFrom) ?: 'seraessobenie@gmail.com';
        $this->fromName = 'LaGloire de dieu';
    }

    public function send(string $toEmail, string $toName, string $subject, string $textBody, string $htmlBody): void
    {
        $socket = @fsockopen($this->host, $this->port, $errno, $errstr, 5.0);
        if (!is_resource($socket)) {
            throw new \RuntimeException(sprintf('Impossible de joindre le serveur SMTP (%s:%d) : %s', $this->host, $this->port, $errstr));
        }

        stream_set_timeout($socket, 5);

        try {
            $this->expect($socket, [220]);
            $this->command($socket, 'EHLO lagloire.local', [250]);
            $this->command($socket, sprintf('MAIL FROM:<%s>', $this->fromEmail), [250]);
            $this->command($socket, sprintf('RCPT TO:<%s>', $toEmail), [250, 251]);
            $this->command($socket, 'DATA', [354]);

            $payload = $this->buildMimeMessage($toEmail, $toName, $subject, $textBody, $htmlBody);
            fwrite($socket, $payload."\r\n.\r\n");
            $this->expect($socket, [250]);
            $this->command($socket, 'QUIT', [221, 250]);
        } finally {
            fclose($socket);
        }
    }

    private function buildMimeMessage(
        string $toEmail,
        string $toName,
        string $subject,
        string $textBody,
        string $htmlBody,
    ): string {
        $boundary = '=_LaGloire_'.bin2hex(random_bytes(12));
        $encodedSubject = '=?UTF-8?B?'.base64_encode($subject).'?=';
        $encodedFromName = '=?UTF-8?B?'.base64_encode($this->fromName).'?=';
        $encodedToName = $toName !== '' ? '=?UTF-8?B?'.base64_encode($toName).'?= ' : '';

        $headers = [
            sprintf('Date: %s', date(DATE_RFC2822)),
            sprintf('From: %s <%s>', $encodedFromName, $this->fromEmail),
            sprintf('To: %s<%s>', $encodedToName, $toEmail),
            sprintf('Reply-To: %s', $this->fromEmail),
            sprintf('Subject: %s', $encodedSubject),
            sprintf('Message-ID: <%s@lagloire.local>', bin2hex(random_bytes(16))),
            'MIME-Version: 1.0',
            sprintf('Content-Type: multipart/alternative; boundary="%s"', $boundary),
        ];

        $body = [
            '--'.$boundary,
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
            '',
            chunk_split(base64_encode($textBody), 76, "\r\n"),
            '--'.$boundary,
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
            '',
            chunk_split(base64_encode($htmlBody), 76, "\r\n"),
            '--'.$boundary.'--',
        ];

        return implode("\r\n", $headers)."\r\n\r\n".implode("\r\n", $body);
    }

    /**
     * @param resource $socket
     * @param list<int> $expectedCodes
     */
    private function command($socket, string $command, array $expectedCodes): void
    {
        fwrite($socket, $command."\r\n");
        $this->expect($socket, $expectedCodes);
    }

    /**
     * @param resource $socket
     * @param list<int> $expectedCodes
     */
    private function expect($socket, array $expectedCodes): void
    {
        $response = '';
        while (($line = fgets($socket, 515)) !== false) {
            $response .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }

        $code = (int) substr($response, 0, 3);
        if (!in_array($code, $expectedCodes, true)) {
            throw new \RuntimeException(sprintf('Erreur SMTP (%d) : %s', $code, trim($response)));
        }
    }
}
