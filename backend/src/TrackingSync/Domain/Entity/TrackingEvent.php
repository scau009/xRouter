<?php

declare(strict_types=1);

namespace App\TrackingSync\Domain\Entity;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'tracking_events')]
class TrackingEvent
{
    #[ORM\Id]
    #[ORM\Column(type: 'string', length: 36)]
    private string $id;

    #[ORM\Column(type: 'string', length: 36)]
    private string $packageId;

    #[ORM\Column(type: 'string', length: 50, nullable: true)]
    private ?string $statusCode = null;

    #[ORM\Column(type: 'text', nullable: true)]
    private ?string $description = null;

    #[ORM\Column(type: 'string', length: 200, nullable: true)]
    private ?string $location = null;

    #[ORM\Column(type: 'datetime_immutable', nullable: true, precision: 6)]
    private ?\DateTimeImmutable $eventTimestamp = null;

    #[ORM\Column(type: 'string', length: 30, nullable: true)]
    private ?string $eventCategory = null;

    #[ORM\Column(type: 'json', nullable: true)]
    private ?array $rawData = null;

    #[ORM\Column(type: 'datetime_immutable', precision: 6)]
    private \DateTimeImmutable $createdAt;

    public function __construct(
        string $id,
        string $packageId,
    ) {
        $this->id = $id;
        $this->packageId = $packageId;
        $this->createdAt = new \DateTimeImmutable();
    }
}
