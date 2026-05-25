<?php

declare(strict_types=1);

namespace App\PackageManagement\Domain\Repository;

use App\PackageManagement\Domain\Entity\Package;
use App\PackageManagement\Domain\ValueObject\PackageId;
use App\PackageManagement\Domain\ValueObject\TrackingNumber;

interface PackageRepositoryInterface
{
    public function save(Package $package): void;

    public function findById(PackageId $id): ?Package;

    public function findByTrackingNumber(TrackingNumber $number): ?Package;

    /** @return Package[] */
    public function findInTransit(): array;

    public function delete(PackageId $id): void;
}
