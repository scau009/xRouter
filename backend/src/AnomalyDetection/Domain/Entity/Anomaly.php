<?php

declare(strict_types=1);

namespace App\AnomalyDetection\Domain\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'tracking_anomalies')]
class Anomaly
{
    #[ORM\Id]
    #[ORM\Column(type: 'string', length: 36)]
    private string $id;

    #[ORM\Column(type: 'string', length: 36)]
    private string $packageId;

    #[ORM\Column(type: 'string', length: 30)]
    private string $anomalyType;

    #[ORM\Column(type: 'string', length: 100, nullable: true)]
    private ?string $anomalyDetail = null;

    #[ORM\Column(type: 'datetime_immutable', precision: 6)]
    private \DateTimeImmutable $detectedAt;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $resolvedAt = null;

    #[ORM\Column(type: 'string', length: 20, nullable: true)]
    private ?string $resolutionType = null;

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $handlerNote = null;

    #[ORM\Column(type: 'datetime_immutable', precision: 6)]
    private \DateTimeImmutable $createdAt;

    public function __construct(string $id, string $packageId, string $anomalyType)
    {
        $this->id = $id;
        $this->packageId = $packageId;
        $this->anomalyType = $anomalyType;
        $this->detectedAt = new \DateTimeImmutable();
        $this->createdAt = new \DateTimeImmutable();
    }
}
