<?php

declare(strict_types=1);

namespace App\Shared\Infrastructure\PHPStan;

use PhpParser\Node;
use PhpParser\Node\Stmt\UseUse;
use PHPStan\Analyser\Scope;
use PHPStan\Rules\Rule;

/**
 * @implements Rule<UseUse>
 */
class ControllerMustNotInjectRepositoryRule implements Rule
{
    public function getNodeType(): string
    {
        return UseUse::class;
    }

    public function processNode(Node $node, Scope $scope): array
    {
        $className = $scope->getClassReflection()?->getName();
        if (!$className || !str_contains($className, '\\Controller\\')) {
            return [];
        }

        $useStatement = $node->name->toString();
        if (str_ends_with($useStatement, 'RepositoryInterface')) {
            return [
                \sprintf(
                    'Controller must not directly use RepositoryInterface. '
                    . 'Use Application\\Command or Application\\Query instead. '
                    . 'Got: %s in %s',
                    $useStatement,
                    $className,
                ),
            ];
        }

        return [];
    }
}
