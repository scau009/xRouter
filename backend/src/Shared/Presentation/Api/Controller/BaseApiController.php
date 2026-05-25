<?php

declare(strict_types=1);

namespace App\Shared\Presentation\Api\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;

abstract class BaseApiController extends AbstractController
{
    protected function ok(mixed $data = null, int $status = 200): JsonResponse
    {
        return \App\Shared\Presentation\Api\Response\ApiResponse::ok($data, $status);
    }

    protected function created(mixed $data = null): JsonResponse
    {
        return \App\Shared\Presentation\Api\Response\ApiResponse::created($data);
    }

    protected function paginated(array $data, int $page, int $limit, int $total): JsonResponse
    {
        return \App\Shared\Presentation\Api\Response\ApiResponse::paginated($data, $page, $limit, $total);
    }

    protected function error(string $code, string $message, int $status = 400): JsonResponse
    {
        return \App\Shared\Presentation\Api\Response\ApiResponse::error($code, $message, $status);
    }
}
