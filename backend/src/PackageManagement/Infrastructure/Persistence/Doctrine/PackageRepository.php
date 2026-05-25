<?php

declare(strict_types=1);

namespace App\PackageManagement\Infrastructure\Persistence\Doctrine;

use App\PackageManagement\Domain\Entity\Package;
use App\PackageManagement\Domain\Repository\PackageRepositoryInterface;
use App\PackageManagement\Domain\ValueObject\PackageId;
use App\PackageManagement\Domain\ValueObject\TrackingNumber;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class PackageRepository extends ServiceEntityRepository implements PackageRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Package::class);
    }

    public function save(Package $package): void
    {
        $this->getEntityManager()->persist($package);
        $this->getEntityManager()->flush();
    }

    public function findById(PackageId $id): ?Package
    {
        return $this->find($id->value());
    }

    public function findByTrackingNumber(TrackingNumber $number): ?Package
    {
        return $this->findOneBy(['trackingNumber' => $number->value()]);
    }

    public function findInTransit(): array
    {
        return $this->createQueryBuilder('p')
            ->where('p.status = :status')
            ->setParameter('status', 'InTransit')
            ->getQuery()
            ->getResult();
    }

    public function delete(PackageId $id): void
    {
        $package = $this->findById($id);
        if ($package) {
            $this->getEntityManager()->remove($package);
            $this->getEntityManager()->flush();
        }
    }
}
