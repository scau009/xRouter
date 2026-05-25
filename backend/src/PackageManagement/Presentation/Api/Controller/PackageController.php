<?php

declare(strict_types=1);

namespace App\PackageManagement\Presentation\Api\Controller;

use App\Infrastructure\Queue\QueryBus;
use App\PackageManagement\Application\Command\ImportPackages\ImportPackagesCommand;
use App\PackageManagement\Application\Query\GetPackageList\GetPackageListQuery;
use App\Shared\Presentation\Api\Response\ApiResponse;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;

#[AsController]
#[Route('/api/v1/packages')]
class PackageController
{
    public function __construct(
        private readonly MessageBusInterface $commandBus,
        private readonly QueryBus $queryBus,
    ) {
    }

    #[Route('', methods: ['GET'])]
    public function list(Request $request): JsonResponse
    {
        $query = new GetPackageListQuery(
            status: $request->query->get('status'),
            anomalyType: $request->query->get('anomaly_type'),
            page: $request->query->getInt('page', 1),
            limit: $request->query->getInt('limit', 50),
        );

        $result = $this->queryBus->query($query);

        return ApiResponse::ok($result);
    }

    #[Route('/import', methods: ['POST'])]
    public function import(Request $request): JsonResponse
    {
        $data = \json_decode($request->getContent(), true);

        $command = new ImportPackagesCommand(
            packages: $data['packages'] ?? [],
            importSource: 'manual',
        );

        $this->commandBus->dispatch($command);

        return ApiResponse::created(['imported' => count($data['packages'] ?? [])]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(string $id): JsonResponse
    {
        // TODO: implement delete command
        return ApiResponse::deleted();
    }
}
