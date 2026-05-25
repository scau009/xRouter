<?php

declare(strict_types=1);

namespace App\Shared\Domain\ValueObject;

class Timestamp
{
    private \DateTimeImmutable $value;

    public function __construct(?\DateTimeImmutable $value = null)
    {
        $this->value = $value ?? new \DateTimeImmutable();
    }

    public function value(): \DateTimeImmutable
    {
        return $this->value;
    }

    public function format(string $format = \DateTimeInterface::ATOM): string
    {
        return $this->value->format($format);
    }

    public function equals(self $other): bool
    {
        return $this->value->getTimestamp() === $other->value->getTimestamp();
    }

    public function isAfter(self $other): bool
    {
        return $this->value > $other->value;
    }

    public function diffInHours(self $other): float
    {
        return \abs($this->value->getTimestamp() - $other->value->getTimestamp()) / 3600;
    }
}
