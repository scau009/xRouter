<?php

declare(strict_types=1);

namespace App\PackageManagement\Application\Command\ImportPackages;

class ImportPackagesCommand
{
    /** @param array<array{trackingNumber: string, carrier: string}> $packages */
    public function __construct(
        public readonly array $packages,
        public readonly string $importSource = 'manual',
        public readonly ?string $batchFileName = null,
    ) {
    }
}
