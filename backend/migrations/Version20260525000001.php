<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260525000001 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create initial database schema: packages, channels, import_batches, tracking_events, tracking_anomalies, accounts, timeliness_daily_stats';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("CREATE TABLE packages (
            id CHAR(36) NOT NULL PRIMARY KEY,
            tracking_number VARCHAR(100) NOT NULL,
            account_id CHAR(36) NOT NULL,
            channel_id CHAR(36) NULL,
            channel_name VARCHAR(100) NULL,
            status VARCHAR(30) NOT NULL DEFAULT 'Pending',
            anomaly_type VARCHAR(30) NULL COMMENT 'OverdueNoUpdate|TransitTimeout|DeliveryFailed|WeightDeviation|Damaged',
            anomaly_detail VARCHAR(100) NULL,
            anomaly_status VARCHAR(20) NULL COMMENT 'PENDING|ACKNOWLEDGED|RESOLVED|DISMISSED',
            anomaly_detected_at TIMESTAMP(6) NULL,
            warehouse_weight_g INT NULL,
            billing_weight_g INT NULL,
            weight_deviation_pct DECIMAL(5,2) NULL,
            destination_country VARCHAR(100) NULL,
            first_tracked_at TIMESTAMP(6) NULL,
            last_tracked_at TIMESTAMP(6) NULL,
            delivered_at TIMESTAMP(6) NULL,
            remark TEXT NULL,
            imported_from VARCHAR(20) NOT NULL DEFAULT 'manual',
            imported_batch_id CHAR(36) NULL,
            sync_status VARCHAR(20) NOT NULL DEFAULT 'pending',
            sync_failed_reason TEXT NULL,
            created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
            deleted_at TIMESTAMP(6) NULL,
            UNIQUE INDEX idx_account_tracking (account_id, tracking_number),
            INDEX idx_status (account_id, status),
            INDEX idx_anomaly (account_id, anomaly_type, anomaly_status),
            INDEX idx_sync_status (sync_status),
            INDEX idx_last_tracked (last_tracked_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $this->addSql("CREATE TABLE channels (
            id CHAR(36) NOT NULL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            carrier_name VARCHAR(100) NOT NULL,
            carrier_code VARCHAR(50) NULL COMMENT 'TrackingMore carrier code',
            expected_min_days INT NOT NULL,
            expected_max_days INT NOT NULL,
            anomaly_threshold_days INT NOT NULL DEFAULT 7,
            is_active TINYINT(1) NOT NULL DEFAULT 1,
            created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $this->addSql("CREATE TABLE import_batches (
            id CHAR(36) NOT NULL PRIMARY KEY,
            account_id CHAR(36) NOT NULL,
            import_method VARCHAR(20) NOT NULL COMMENT 'manual|excel',
            file_name VARCHAR(255) NULL,
            total_count INT NOT NULL,
            success_count INT NOT NULL,
            fail_count INT NOT NULL DEFAULT 0,
            created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            INDEX idx_account_batch (account_id, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $this->addSql("CREATE TABLE tracking_events (
            id CHAR(36) NOT NULL PRIMARY KEY,
            package_id CHAR(36) NOT NULL COMMENT '关联包裹 ID',
            status_code VARCHAR(50) NULL COMMENT 'TrackingMore 原始状态码',
            description TEXT NULL COMMENT '轨迹描述原文',
            location VARCHAR(200) NULL COMMENT '发生地点',
            event_timestamp TIMESTAMP(6) NULL COMMENT '事件发生时间（UTC）',
            event_category VARCHAR(30) NULL COMMENT '轨迹预分类：NORMAL|DELIVERY_ATTEMPT|ADDRESS_ISSUE|CUSTOMS|RETURN|DAMAGE|OTHER',
            raw_data JSON NULL COMMENT '原始 API 返回（调试 + 数据挖掘）',
            created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            INDEX idx_package_event (package_id, event_timestamp),
            INDEX idx_package_created (package_id, created_at),
            INDEX idx_event_category (event_category),
            INDEX idx_event_timestamp (event_timestamp)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='包裹轨迹事件表'");

        $this->addSql("CREATE TABLE tracking_anomalies (
            id CHAR(36) NOT NULL PRIMARY KEY,
            package_id CHAR(36) NOT NULL,
            anomaly_type VARCHAR(30) NOT NULL,
            anomaly_detail VARCHAR(100) NULL,
            detected_at TIMESTAMP(6) NOT NULL,
            resolved_at TIMESTAMP(6) NULL,
            resolution_type VARCHAR(20) NULL COMMENT 'resolved|dismissed|auto_cleared',
            handler_note TEXT NULL,
            created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            INDEX idx_package_anomaly (package_id, detected_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $this->addSql("CREATE TABLE accounts (
            id CHAR(36) NOT NULL PRIMARY KEY,
            email VARCHAR(255) NOT NULL UNIQUE,
            name VARCHAR(100) NULL,
            plan_type VARCHAR(20) NOT NULL DEFAULT 'free',
            tracking_more_api_key VARCHAR(255) NULL COMMENT '加密存储',
            last_login_at TIMESTAMP(6) NULL,
            created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $this->addSql("CREATE TABLE timeliness_daily_stats (
            id CHAR(36) NOT NULL PRIMARY KEY,
            account_id CHAR(36) NOT NULL,
            channel_id CHAR(36) NULL,
            stat_date DATE NOT NULL,
            package_count INT NOT NULL DEFAULT 0,
            delivered_count INT NOT NULL DEFAULT 0,
            anomaly_count INT NOT NULL DEFAULT 0,
            avg_delivery_hours DECIMAL(10,2) NULL,
            p50_delivery_hours DECIMAL(10,2) NULL,
            p95_delivery_hours DECIMAL(10,2) NULL,
            UNIQUE INDEX idx_channel_date (account_id, channel_id, stat_date)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE IF EXISTS timeliness_daily_stats');
        $this->addSql('DROP TABLE IF EXISTS accounts');
        $this->addSql('DROP TABLE IF EXISTS tracking_anomalies');
        $this->addSql('DROP TABLE IF EXISTS tracking_events');
        $this->addSql('DROP TABLE IF EXISTS import_batches');
        $this->addSql('DROP TABLE IF EXISTS channels');
        $this->addSql('DROP TABLE IF EXISTS packages');
    }
}
