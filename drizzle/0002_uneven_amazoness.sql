CREATE TABLE `billing_accounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`stripe_customer_id` varchar(255),
	`stripe_subscription_id` varchar(255),
	`trial_ends_at` timestamp,
	`trial_active` boolean DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `billing_accounts_id` PRIMARY KEY(`id`),
	CONSTRAINT `billing_accounts_stripe_customer_id_unique` UNIQUE(`stripe_customer_id`)
);
--> statement-breakpoint
CREATE TABLE `billing_meters` (
	`id` int AUTO_INCREMENT NOT NULL,
	`billing_account_id` int NOT NULL,
	`usage_log_id` int,
	`stripe_event_id` varchar(255),
	`event_name` varchar(100) NOT NULL,
	`value` decimal(10,6) NOT NULL,
	`synced` boolean DEFAULT false,
	`synced_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `billing_meters_id` PRIMARY KEY(`id`),
	CONSTRAINT `billing_meters_stripe_event_id_unique` UNIQUE(`stripe_event_id`)
);
--> statement-breakpoint
CREATE TABLE `monthly_invoices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`billing_account_id` int NOT NULL,
	`month` varchar(7) NOT NULL,
	`cost_base` decimal(12,6) DEFAULT '0',
	`cost_markup` decimal(12,6) DEFAULT '0',
	`cost_total` decimal(12,6) DEFAULT '0',
	`stripe_invoice_id` varchar(255),
	`status` enum('draft','sent','paid','failed') DEFAULT 'draft',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `monthly_invoices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `service_pricing` (
	`id` int AUTO_INCREMENT NOT NULL,
	`service` varchar(100) NOT NULL,
	`display_name` varchar(255) NOT NULL,
	`cost_per_unit` decimal(10,8) NOT NULL,
	`unit` varchar(50) DEFAULT 'call',
	`markup_percent` decimal(5,2) DEFAULT '25.00',
	`active` boolean DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `service_pricing_id` PRIMARY KEY(`id`),
	CONSTRAINT `service_pricing_service_unique` UNIQUE(`service`)
);
--> statement-breakpoint
CREATE TABLE `usage_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`billing_account_id` int,
	`service` varchar(100) NOT NULL,
	`connector` varchar(100),
	`action` varchar(100),
	`cost_base` decimal(10,6) NOT NULL,
	`markup_percent` decimal(5,2) DEFAULT '25.00',
	`cost_final` decimal(10,6) NOT NULL,
	`metadata` json,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `usage_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `billing_accounts` ADD CONSTRAINT `billing_accounts_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `billing_meters` ADD CONSTRAINT `billing_meters_billing_account_id_fk` FOREIGN KEY (`billing_account_id`) REFERENCES `billing_accounts`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `billing_meters` ADD CONSTRAINT `billing_meters_usage_log_id_fk` FOREIGN KEY (`usage_log_id`) REFERENCES `usage_logs`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `monthly_invoices` ADD CONSTRAINT `monthly_invoices_billing_account_id_fk` FOREIGN KEY (`billing_account_id`) REFERENCES `billing_accounts`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `usage_logs` ADD CONSTRAINT `usage_logs_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `usage_logs` ADD CONSTRAINT `usage_logs_billing_account_id_fk` FOREIGN KEY (`billing_account_id`) REFERENCES `billing_accounts`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `billing_accounts_user_id_idx` ON `billing_accounts` (`user_id`);--> statement-breakpoint
CREATE INDEX `billing_accounts_stripe_customer_idx` ON `billing_accounts` (`stripe_customer_id`);--> statement-breakpoint
CREATE INDEX `billing_meters_billing_account_idx` ON `billing_meters` (`billing_account_id`);--> statement-breakpoint
CREATE INDEX `billing_meters_synced_idx` ON `billing_meters` (`synced`);--> statement-breakpoint
CREATE INDEX `monthly_invoices_billing_account_idx` ON `monthly_invoices` (`billing_account_id`);--> statement-breakpoint
CREATE INDEX `monthly_invoices_month_idx` ON `monthly_invoices` (`month`);--> statement-breakpoint
CREATE INDEX `service_pricing_service_idx` ON `service_pricing` (`service`);--> statement-breakpoint
CREATE INDEX `usage_logs_user_id_idx` ON `usage_logs` (`user_id`);--> statement-breakpoint
CREATE INDEX `usage_logs_user_timestamp_idx` ON `usage_logs` (`user_id`,`timestamp`);--> statement-breakpoint
CREATE INDEX `usage_logs_billing_account_idx` ON `usage_logs` (`billing_account_id`);--> statement-breakpoint
CREATE INDEX `usage_logs_service_idx` ON `usage_logs` (`service`);