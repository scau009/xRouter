<?php

declare(strict_types=1);

namespace App\PackageManagement\Application\Command\ImportPackages;

class ImportResult
{
    /** @param array<int, array{row: int, reason: string}> $failed */
    public function __construct(
        public readonly int $imported,
        public readonly array $failed = [],
    ) {
    }
}
