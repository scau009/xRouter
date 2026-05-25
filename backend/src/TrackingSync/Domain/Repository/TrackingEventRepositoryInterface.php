<?php

declare(strict_types=1);

namespace App\TrackingSync\Domain\Repository;

use App\TrackingSync\Domain\Entity\TrackingEvent;

interface TrackingEventRepositoryInterface
{
    public function save(TrackingEvent $event): void;

    /** @return TrackingEvent[] */
    public function findByPackageId(string $packageId): array;
}
