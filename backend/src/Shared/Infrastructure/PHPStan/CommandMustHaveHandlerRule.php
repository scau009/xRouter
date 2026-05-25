<?php

declare(strict_types=1);

namespace App\Shared\Infrastructure\PHPStan;

use PhpParser\Node;
use PhpParser\Node\Stmt\Class_;
use PHPStan\Analyser\Scope;
use PHPStan\Reflection\ReflectionProvider;
use PHPStan\Rules\Rule;

/**
 * @implements Rule<Class_>
 */
class CommandMustHaveHandlerRule implements Rule
{
    public function __construct(
        private ReflectionProvider $reflectionProvider,
    ) {}

    public function getNodeType(): string
    {
        return Class_::class;
    }

    public function processNode(Node $node, Scope $scope): array
    {
        if (!$node instanceof Class_ || $node->isAnonymous()) {
            return [];
        }

        // Skip abstract classes, interfaces, and traits
        if ($node->isAbstract() || $node->isInterface()) {
            return [];
        }

        $fullName = (string) $node->namespacedName;
        if ($fullName === '') {
            return [];
        }

        // Match *Command but not *CommandHandler
        if (!str_ends_with($fullName, 'Command')) {
            return [];
        }
        if (str_ends_with($fullName, 'CommandHandler')) {
            return [];
        }

        // Derive expected handler class name
        $handlerClass = preg_replace('/Command$/', 'CommandHandler', $fullName);

        if ($this->reflectionProvider->hasClass($handlerClass)) {
            return [];
        }

        return [
            \sprintf(
                'Missing CommandHandler for %s. Expected %s to exist.',
                $fullName,
                $handlerClass,
            ),
        ];
    }
}
