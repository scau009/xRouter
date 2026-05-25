<?php

declare(strict_types=1);

namespace App\Shared\Presentation\Api\Exception;

use App\Shared\Domain\Exception\DomainException;
use App\Shared\Presentation\Api\Response\ApiResponse;
use Symfony\Component\HttpKernel\Event\ExceptionEvent;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\Messenger\Exception\HandlerFailedException;

class ApiExceptionHandler
{
    public function onKernelException(ExceptionEvent $event): void
    {
        $exception = $event->getThrowable();

        // Unwrap Messenger HandlerFailedException
        if ($exception instanceof HandlerFailedException) {
            $exception = $exception->getPrevious() ?? $exception;
        }

        if ($exception instanceof DomainException) {
            $response = ApiResponse::error(
                $exception->getErrorCode() ?? 'DOMAIN_ERROR',
                $exception->getMessage(),
                422,
            );
        } elseif ($exception instanceof HttpExceptionInterface) {
            $response = ApiResponse::error(
                'HTTP_ERROR',
                $exception->getMessage(),
                $exception->getStatusCode(),
            );
        } else {
            $response = ApiResponse::error(
                'INTERNAL_ERROR',
                $exception->getMessage(),
                500,
            );
        }

        $event->setResponse($response);
    }
}
