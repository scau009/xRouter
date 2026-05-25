<?php

declare(strict_types=1);

namespace App\TrackingSync\Application\Command\SyncPackage;

class SyncPackageCommand
{
    public function __construct(
        public readonly string $packageId,
    ) {
    }
}
