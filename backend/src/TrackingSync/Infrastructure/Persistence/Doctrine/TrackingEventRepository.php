<?php

declare(strict_types=1);

namespace App\TrackingSync\Infrastructure\Persistence\Doctrine;

use App\TrackingSync\Domain\Entity\TrackingEvent;
use App\TrackingSync\Domain\Repository\TrackingEventRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class TrackingEventRepository extends ServiceEntityRepository implements TrackingEventRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, TrackingEvent::class);
    }

    public function save(TrackingEvent $event): void
    {
        $this->getEntityManager()->persist($event);
        $this->getEntityManager()->flush();
    }

    public function findByPackageId(string $packageId): array
    {
        return $this->findBy(['packageId' => $packageId], ['eventTimestamp' => 'ASC']);
    }
}
