<?php

declare(strict_types=1);

namespace App\Shared\Presentation\Api\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/v1/health')]
class HealthController extends BaseApiController
{
    #[Route('', methods: ['GET'])]
    public function check(): JsonResponse
    {
        return $this->ok([
            'status' => 'ok',
            'timestamp' => (new \DateTimeImmutable())->format(\DateTimeInterface::ATOM),
        ]);
    }
}
