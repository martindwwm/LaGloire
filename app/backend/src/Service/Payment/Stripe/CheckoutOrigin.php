<?php

declare(strict_types=1);

namespace App\Service\Payment\Stripe;

/**
 * Page du frontend sur laquelle Stripe Checkout redirige le donateur.
 */
enum CheckoutOrigin: string
{
    case DonationPage = 'donation_page';
    case MemberSpace = 'member_space';

    public static function fromPayload(mixed $value): self
    {
        return is_string($value) ? (self::tryFrom($value) ?? self::DonationPage) : self::DonationPage;
    }

    public function path(): string
    {
        return match ($this) {
            self::DonationPage => '/don',
            self::MemberSpace => '/espace-membre',
        };
    }
}
