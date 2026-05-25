<?php

declare(strict_types=1);

namespace App\Shared\Presentation\Api\Response;

use Symfony\Component\HttpFoundation\JsonResponse;

class PaginatedResponse extends JsonResponse
{
    public function __construct(array $data, int $page, int $limit, int $total, array $headers = [])
    {
        parent::__construct([
            'success' => true,
            'data' => $data,
            'meta' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
            ],
        ], 200, $headers);
    }
}
