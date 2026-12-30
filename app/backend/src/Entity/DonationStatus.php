<?php

declare(strict_types=1);

namespace App\Entity;

/**
 * Cycle de vie d'un don.
 *
 * Virement : registered → verified | cancelled (validation manuelle par l'administration).
 * Carte (Stripe) : pending_payment → paid | failed | expired (piloté par les webhooks Stripe).
 */
enum DonationStatus: string
{
    case Registered = 'registered';
    case Verified = 'verified';
    case Cancelled = 'cancelled';
    case PendingPayment = 'pending_payment';
    case Paid = 'paid';
    case Failed = 'failed';
    case Expired = 'expired';
}
