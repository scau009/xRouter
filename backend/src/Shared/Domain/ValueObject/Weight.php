<?php

declare(strict_types=1);

namespace App\Shared\Domain\ValueObject;

class Weight
{
    public function __construct(
        private readonly int $grams,
    ) {
        if ($grams < 0) {
            throw new \InvalidArgumentException('Weight cannot be negative');
        }
    }

    public function grams(): int
    {
        return $this->grams;
    }

    public function kilograms(): float
    {
        return $this->grams / 1000;
    }

    public function deviationPercent(self $other): float
    {
        if ($other->grams === 0) {
            return 0.0;
        }

        return \round((($this->grams - $other->grams) / $other->grams) * 100, 2);
    }
}
