<?php

declare(strict_types=1);

namespace App\TrackingSync\Domain\Port;

interface TrackingProviderInterface
{
    /** @return array<int, array{statusCode?: string, description?: string, location?: string, eventTimestamp?: string}> */
    public function query(string $trackingNumber): array;

    public function getProviderName(): string;
}
