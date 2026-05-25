<?php

declare(strict_types=1);

namespace App\PackageManagement\Domain\ValueObject;

enum PackageStatus: string
{
    case Pending = 'Pending';
    case InTransit = 'InTransit';
    case Delivered = 'Delivered';
    case Failed = 'Failed';
    case Returned = 'Returned';
    case Exception = 'Exception';

    public function isTerminal(): bool
    {
        return \in_array($this, [self::Delivered, self::Failed, self::Returned]);
    }
}
