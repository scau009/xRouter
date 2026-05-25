<?php

declare(strict_types=1);

namespace App\PackageManagement\Domain\Event;

use App\PackageManagement\Domain\ValueObject\PackageId;
use App\PackageManagement\Domain\ValueObject\PackageStatus;
use App\Shared\Domain\Event\DomainEvent;

class PackageStatusChanged implements DomainEvent
{
    private \DateTimeImmutable $occurredAt;

    public function __construct(
        private readonly PackageId $packageId,
        private readonly PackageStatus $oldStatus,
        private readonly PackageStatus $newStatus,
    ) {
        $this->occurredAt = new \DateTimeImmutable();
    }

    public function getPackageId(): PackageId
    {
        return $this->packageId;
    }

    public function getOldStatus(): PackageStatus
    {
        return $this->oldStatus;
    }

    public function getNewStatus(): PackageStatus
    {
        return $this->newStatus;
    }

    public function occurredAt(): \DateTimeImmutable
    {
        return $this->occurredAt;
    }
}
