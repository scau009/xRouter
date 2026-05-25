<?php

declare(strict_types=1);

namespace App\Infrastructure\Monitoring;

use Symfony\Component\Messenger\Envelope;
use Symfony\Component\Messenger\Middleware\MiddlewareInterface;
use Symfony\Component\Messenger\Middleware\StackInterface;

class MetricsMiddleware implements MiddlewareInterface
{
    public function handle(Envelope $envelope, StackInterface $stack): Envelope
    {
        $start = \microtime(true);

        $envelope = $stack->next()->handle($envelope, $stack);

        $duration = (\microtime(true) - $start) * 1000;
        $messageClass = $envelope->getMessage()::class;

        // TODO: emit Prometheus metric
        // metric: messenger_message_duration_ms{message="<class>"} <duration>
        // metric: messenger_message_count{message="<class>"} 1

        return $envelope;
    }
}
