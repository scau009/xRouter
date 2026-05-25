<?php

declare(strict_types=1);

namespace App\Shared\Presentation\Api\Response;

use Symfony\Component\HttpFoundation\JsonResponse;

class ApiResponse
{
    public static function ok(mixed $data = null, int $status = 200, array $headers = []): JsonResponse
    {
        return new JsonResponse([
            'success' => true,
            'data' => $data,
        ], $status, $headers);
    }

    public static function created(mixed $data = null): JsonResponse
    {
        return self::ok($data, 201);
    }

    public static function deleted(): JsonResponse
    {
        return self::ok(null, 204);
    }

    public static function paginated(array $data, int $page, int $limit, int $total): JsonResponse
    {
        return new JsonResponse([
            'success' => true,
            'data' => $data,
            'meta' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
            ],
        ]);
    }

    public static function error(string $code, string $message, int $status = 400, ?string $requestId = null): JsonResponse
    {
        return new JsonResponse([
            'success' => false,
            'error' => [
                'code' => $code,
                'message' => $message,
                'request_id' => $requestId,
            ],
        ], $status);
    }
}
