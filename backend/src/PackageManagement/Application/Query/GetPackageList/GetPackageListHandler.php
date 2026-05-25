<?php

declare(strict_types=1);

namespace App\PackageManagement\Application\Query\GetPackageList;

use App\PackageManagement\Domain\Repository\PackageRepositoryInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
class GetPackageListHandler
{
    public function __construct(
        private readonly PackageRepositoryInterface $packageRepo,
    ) {
    }

    public function __invoke(GetPackageListQuery $query): array
    {
        // TODO: implement paginated query with filters
        return [];
    }
}
