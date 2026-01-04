CREATE TABLE `lead_interactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lead_id` int NOT NULL,
	`type` varchar(50) NOT NULL,
	`description` text,
	`outcome` varchar(50),
	`notes` text,
	`duration` int,
	`metadata` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lead_interactions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int,
	`email` varchar(320) NOT NULL,
	`name` varchar(255) NOT NULL,
	`company` varchar(255),
	`industry` varchar(100),
	`pain_points` json,
	`time_wasted` text,
	`money_lost` text,
	`employee_count` varchar(50),
	`want_reduce_headcount` varchar(10),
	`main_challenge` text,
	`score` int DEFAULT 0,
	`priority` varchar(20) DEFAULT 'medium',
	`status` varchar(20) DEFAULT 'new',
	`source` varchar(50) DEFAULT 'qualify_form',
	`notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `lead_interactions` ADD CONSTRAINT `lead_interactions_lead_id_fk` FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `lead_interactions_lead_id_idx` ON `lead_interactions` (`lead_id`);--> statement-breakpoint
CREATE INDEX `lead_interactions_type_idx` ON `lead_interactions` (`type`);--> statement-breakpoint
CREATE INDEX `leads_email_idx` ON `leads` (`email`);--> statement-breakpoint
CREATE INDEX `leads_user_id_idx` ON `leads` (`user_id`);--> statement-breakpoint
CREATE INDEX `leads_priority_idx` ON `leads` (`priority`);--> statement-breakpoint
CREATE INDEX `leads_status_idx` ON `leads` (`status`);