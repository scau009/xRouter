<?php

declare(strict_types=1);

namespace App\PackageManagement\Application\Query\GetPackageList;

class GetPackageListQuery
{
    public function __construct(
        public readonly ?string $status = null,
        public readonly ?string $anomalyType = null,
        public readonly int $page = 1,
        public readonly int $limit = 50,
    ) {
    }
}
