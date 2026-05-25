<?php

declare(strict_types=1);

namespace App\PackageManagement\Application\Command\ImportPackages;

use App\PackageManagement\Domain\Entity\Package;
use App\PackageManagement\Domain\Repository\PackageRepositoryInterface;
use App\PackageManagement\Domain\ValueObject\PackageId;
use App\PackageManagement\Domain\ValueObject\TrackingNumber;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
class ImportPackagesHandler
{
    public function __construct(
        private readonly PackageRepositoryInterface $packageRepo,
    ) {
    }

    public function __invoke(ImportPackagesCommand $command): ImportResult
    {
        $imported = 0;
        $failed = [];

        foreach ($command->packages as $index => $data) {
            try {
                $package = new Package(
                    id: new PackageId(),
                    trackingNumber: new TrackingNumber($data['trackingNumber']),
                    accountId: 'default',
                    channelId: $data['carrier'] ?? null,
                    channelName: $data['carrier'] ?? null,
                );
                $this->packageRepo->save($package);
                ++$imported;
            } catch (\Throwable $e) {
                $failed[] = ['row' => $index, 'reason' => $e->getMessage()];
            }
        }

        return new ImportResult($imported, $failed);
    }
}
