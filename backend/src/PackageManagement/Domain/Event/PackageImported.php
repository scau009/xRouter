<?php

declare(strict_types=1);

namespace App\PackageManagement\Domain\Event;

use App\PackageManagement\Domain\ValueObject\PackageId;
use App\Shared\Domain\Event\DomainEvent;

class PackageImported implements DomainEvent
{
    private \DateTimeImmutable $occurredAt;

    public function __construct(
        private readonly PackageId $packageId,
        private readonly string $accountId,
        private readonly string $importSource,
    ) {
        $this->occurredAt = new \DateTimeImmutable();
    }

    public function getPackageId(): PackageId
    {
        return $this->packageId;
    }

    public function getAccountId(): string
    {
        return $this->accountId;
    }

    public function getImportSource(): string
    {
        return $this->importSource;
    }

    public function occurredAt(): \DateTimeImmutable
    {
        return $this->occurredAt;
    }
}
