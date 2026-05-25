<?php

declare(strict_types=1);

namespace App\PackageManagement\Domain\Entity;

use App\PackageManagement\Domain\ValueObject\PackageId;
use App\PackageManagement\Domain\ValueObject\PackageStatus;
use App\PackageManagement\Domain\ValueObject\TrackingNumber;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'packages')]
class Package
{
    #[ORM\Id]
    #[ORM\Column(type: 'string', length: 36)]
    private string $id;

    #[ORM\Column(type: 'string', length: 100)]
    private string $trackingNumber;

    #[ORM\Column(type: 'string', length: 36)]
    private string $accountId;

    #[ORM\Column(type: 'string', length: 36, nullable: true)]
    private ?string $channelId = null;

    #[ORM\Column(type: 'string', length: 100, nullable: true)]
    private ?string $channelName = null;

    #[ORM\Column(type: 'string', length: 30)]
    private string $status;

    #[ORM\Column(type: 'string', length: 30, nullable: true)]
    private ?string $anomalyType = null;

    #[ORM\Column(type: 'string', length: 100, nullable: true)]
    private ?string $anomalyDetail = null;

    #[ORM\Column(type: 'string', length: 20, nullable: true)]
    private ?string $anomalyStatus = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $anomalyDetectedAt = null;

    #[ORM\Column(type: 'integer', nullable: true)]
    private ?int $warehouseWeightG = null;

    #[ORM\Column(type: 'integer', nullable: true)]
    private ?int $billingWeightG = null;

    #[ORM\Column(type: 'decimal', precision: 5, scale: 2, nullable: true)]
    private ?string $weightDeviationPct = null;

    #[ORM\Column(type: 'string', length: 100, nullable: true)]
    private ?string $destinationCountry = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $firstTrackedAt = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $lastTrackedAt = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $deliveredAt = null;

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $remark = null;

    #[ORM\Column(type: 'string', length: 20)]
    private string $importedFrom = 'manual';

    #[ORM\Column(type: 'string', length: 36, nullable: true)]
    private ?string $importedBatchId = null;

    #[ORM\Column(type: 'string', length: 20)]
    private string $syncStatus = 'pending';

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $syncFailedReason = null;

    #[ORM\Column(type: 'datetime_immutable', precision: 6)]
    private \DateTimeImmutable $createdAt;

    #[ORM\Column(type: 'datetime_immutable', precision: 6)]
    private \DateTimeImmutable $updatedAt;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $deletedAt = null;

    public function __construct(
        PackageId $id,
        TrackingNumber $trackingNumber,
        string $accountId,
        ?string $channelId = null,
        ?string $channelName = null,
    ) {
        $this->id = $id->value();
        $this->trackingNumber = $trackingNumber->value();
        $this->accountId = $accountId;
        $this->channelId = $channelId;
        $this->channelName = $channelName;
        $this->status = PackageStatus::Pending->value;
        $this->createdAt = new \DateTimeImmutable();
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): PackageId
    {
        return new PackageId($this->id);
    }

    public function getTrackingNumber(): TrackingNumber
    {
        return new TrackingNumber($this->trackingNumber);
    }

    public function getAccountId(): string
    {
        return $this->accountId;
    }

    public function getStatus(): PackageStatus
    {
        return PackageStatus::from($this->status);
    }

    public function setStatus(PackageStatus $status): void
    {
        $this->status = $status->value;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function markAsDelivered(\DateTimeImmutable $deliveredAt): void
    {
        $this->status = PackageStatus::Delivered->value;
        $this->deliveredAt = $deliveredAt;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function setAnomaly(?string $anomalyType, ?string $anomalyDetail, ?string $anomalyStatus): void
    {
        if ($this->getStatus() === PackageStatus::Delivered) {
            throw new \DomainException('Cannot mark delivered package as anomalous');
        }
        $this->anomalyType = $anomalyType;
        $this->anomalyDetail = $anomalyDetail;
        $this->anomalyStatus = $anomalyStatus;
        $this->anomalyDetectedAt = new \DateTimeImmutable();
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getChannelId(): ?string
    {
        return $this->channelId;
    }

    public function getChannelName(): ?string
    {
        return $this->channelName;
    }

    public function markSynced(): void
    {
        $this->syncStatus = 'synced';
        $this->updatedAt = new \DateTimeImmutable();
    }
}
