<?php

declare(strict_types=1);

namespace App\Shared\Infrastructure\Symfony;

use Doctrine\ORM\Mapping as ORM;

trait DoctrineEntityIdTrait
{
    #[ORM\Id]
    #[ORM\Column(type: 'string', length: 36)]
    private string $id;

    public function getId(): string
    {
        return $this->id;
    }
}
