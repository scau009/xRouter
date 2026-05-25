<?php

declare(strict_types=1);

namespace App\Shared\Domain\Exception;

class DomainException extends \DomainException
{
    public function __construct(
        string $message = '',
        private readonly ?string $errorCode = null,
        int $code = 0,
        ?\Throwable $previous = null,
    ) {
        parent::__construct($message, $code, $previous);
    }

    public function getErrorCode(): ?string
    {
        return $this->errorCode;
    }
}
