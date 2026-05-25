<?php

declare(strict_types=1);

namespace App\Shared\Domain\Enum;

enum StatusEnum: string
{
    case Pending = 'pending';
    case InTransit = 'InTransit';
    case Delivered = 'Delivered';
    case Failed = 'Failed';
    case Returned = 'Returned';
}
