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
class DomainLayerNoInfrastructureRule implements Rule
{
    private const DOMAIN_NAMESPACE = 'App\\';
    private const FORBIDDEN_PREFIXES = [
        'Symfony\\',
        'Doctrine\\ORM\\Mapping' => 'Doctrine\\ORM\\Mapping', // allowed separately
        'Doctrine\\' => 'Doctrine\\', // everything except Mapping
        'App\\Infrastructure\\',
        'App\\*\\Infrastructure\\',
    ];

    public function getNodeType(): string
    {
        return UseUse::class;
    }

    public function processNode(Node $node, Scope $scope): array
    {
        $className = $scope->getClassReflection()?->getName();
        if (!$className || !\str_contains($className, '\\Domain\\')) {
            return [];
        }

        $useStatement = $node->name->toString();

        if ($useStatement === 'Doctrine\\ORM\\Mapping\\Column'
            || \str_starts_with($useStatement, 'Doctrine\\ORM\\Mapping\\')) {
            return [];
        }

        if (\str_starts_with($useStatement, 'Doctrine\\')) {
            return [
                'Domain layer cannot depend on Doctrine (ORM\\Mapping is allowed). Got: ' . $useStatement,
            ];
        }

        if (\str_starts_with($useStatement, 'Symfony\\')) {
            return [
                'Domain layer cannot depend on Symfony classes. Got: ' . $useStatement,
            ];
        }

        if (\str_contains($useStatement, '\\Infrastructure\\')) {
            return [
                'Domain layer cannot depend on Infrastructure classes. Got: ' . $useStatement,
            ];
        }

        if (\str_contains($useStatement, '\\Presentation\\')) {
            return [
                'Domain layer cannot depend on Presentation classes. Got: ' . $useStatement,
            ];
        }

        return [];
    }
}
