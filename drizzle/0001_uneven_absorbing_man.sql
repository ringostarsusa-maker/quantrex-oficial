CREATE TABLE `activity_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`userId` int,
	`action` varchar(100) NOT NULL,
	`entityType` varchar(100) NOT NULL,
	`entityId` int,
	`details` json,
	`ipAddress` varchar(45),
	`userAgent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activity_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `companies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`industry` varchar(100),
	`website` varchar(500),
	`logoUrl` text,
	`plan` enum('free','starter','pro','enterprise') NOT NULL DEFAULT 'free',
	`ownerId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `companies_id` PRIMARY KEY(`id`),
	CONSTRAINT `companies_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `company_members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`userId` int NOT NULL,
	`memberRole` enum('owner','admin','member','viewer') NOT NULL DEFAULT 'member',
	`invitedAt` timestamp NOT NULL DEFAULT (now()),
	`joinedAt` timestamp,
	CONSTRAINT `company_members_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dashboard_widgets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dashboardId` int NOT NULL,
	`metricId` int,
	`widgetType` enum('kpi_card','line_chart','bar_chart','area_chart','pie_chart','donut_chart','table','funnel','scorecard','gauge','heatmap','text') NOT NULL,
	`title` varchar(255) NOT NULL,
	`config` json,
	`position` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dashboard_widgets_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dashboards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`dashboardType` enum('overview','marketing','sales','funnel','custom') NOT NULL DEFAULT 'custom',
	`layout` json,
	`isDefault` boolean NOT NULL DEFAULT false,
	`isPublic` boolean NOT NULL DEFAULT false,
	`createdById` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dashboards_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `data_sources` (
	`id` int AUTO_INCREMENT NOT NULL,
	`integrationId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`sourceType` varchar(100) NOT NULL,
	`sourceId` varchar(255) NOT NULL,
	`config` json,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `data_sources_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `goals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`metricId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`targetValue` decimal(18,4) NOT NULL,
	`currentValue` decimal(18,4),
	`startDate` date NOT NULL,
	`endDate` date NOT NULL,
	`goalStatus` enum('on_track','at_risk','behind','achieved','missed') NOT NULL DEFAULT 'on_track',
	`createdById` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `goals_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `insights` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`insightType` enum('anomaly','trend','recommendation','alert','opportunity','warning') NOT NULL,
	`insightSeverity` enum('info','low','medium','high','critical') NOT NULL DEFAULT 'info',
	`category` varchar(100),
	`title` varchar(500) NOT NULL,
	`description` text NOT NULL,
	`metrics` json,
	`actionItems` json,
	`impact` varchar(255),
	`confidence` decimal(5,2),
	`isRead` boolean NOT NULL DEFAULT false,
	`isDismissed` boolean NOT NULL DEFAULT false,
	`generatedAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	CONSTRAINT `insights_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `integrations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`integrationType` enum('google_analytics','meta_ads','google_ads','hubspot','salesforce','linkedin_ads','tiktok_ads','shopify','stripe','custom') NOT NULL,
	`name` varchar(255) NOT NULL,
	`integrationStatus` enum('active','inactive','error','pending') NOT NULL DEFAULT 'pending',
	`credentials` json,
	`config` json,
	`lastSyncAt` timestamp,
	`syncFrequency` enum('realtime','hourly','daily','weekly') NOT NULL DEFAULT 'daily',
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `integrations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `metric_data` (
	`id` int AUTO_INCREMENT NOT NULL,
	`metricId` int NOT NULL,
	`value` decimal(18,4) NOT NULL,
	`previousValue` decimal(18,4),
	`target` decimal(18,4),
	`date` date NOT NULL,
	`periodType` enum('daily','weekly','monthly') NOT NULL DEFAULT 'daily',
	`dimensions` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `metric_data_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `metrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`dataSourceId` int,
	`name` varchar(255) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`metricCategory` enum('acquisition','engagement','conversion','revenue','retention','cost','custom') NOT NULL,
	`metricType` enum('count','currency','percentage','ratio','duration','score') NOT NULL,
	`formula` text,
	`unit` varchar(50),
	`isCustom` boolean NOT NULL DEFAULT false,
	`isActive` boolean NOT NULL DEFAULT true,
	`displayOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `metrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`companyId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`reportType` enum('weekly_summary','monthly_review','quarterly_analysis','custom') NOT NULL DEFAULT 'custom',
	`config` json,
	`schedule` varchar(100),
	`recipients` json,
	`lastGeneratedAt` timestamp,
	`lastGeneratedUrl` text,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdById` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `avatarUrl` text;