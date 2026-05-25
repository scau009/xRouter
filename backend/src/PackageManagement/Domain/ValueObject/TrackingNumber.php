<?php

declare(strict_types=1);

namespace App\PackageManagement\Domain\ValueObject;

class TrackingNumber
{
    public function __construct(private readonly string $value)
    {
        if ('' === \trim($value)) {
            throw new \InvalidArgumentException('Tracking number cannot be empty');
        }
    }

    public function value(): string
    {
        return $this->value;
    }

    public function equals(self $other): bool
    {
        return $this->value === $other->value;
    }

    public function __toString(): string
    {
        return $this->value;
    }
}
