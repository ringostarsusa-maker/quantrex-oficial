CREATE TABLE `achievement_stats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`achievementId` varchar(100) NOT NULL,
	`achievementName` varchar(255) NOT NULL,
	`totalUnlocked` int NOT NULL DEFAULT 0,
	`percentageUnlocked` int NOT NULL DEFAULT 0,
	`lastUpdatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `achievement_stats_id` PRIMARY KEY(`id`),
	CONSTRAINT `achievement_stats_achievementId_unique` UNIQUE(`achievementId`)
);
--> statement-breakpoint
CREATE TABLE `first_logins` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`email` varchar(320) NOT NULL,
	`emailSent` boolean NOT NULL DEFAULT false,
	`emailSentAt` timestamp,
	`firstChatEmailSent` boolean NOT NULL DEFAULT false,
	`firstChatEmailSentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `first_logins_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_achievements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`achievementId` varchar(100) NOT NULL,
	`achievementName` varchar(255) NOT NULL,
	`achievementDescription` text,
	`unlockedAt` timestamp NOT NULL DEFAULT (now()),
	`notificationSent` boolean NOT NULL DEFAULT false,
	`notificationSentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_achievements_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_leaderboard` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`userName` varchar(255),
	`userEmail` varchar(320),
	`totalAchievements` int NOT NULL DEFAULT 0,
	`totalLeads` int NOT NULL DEFAULT 0,
	`totalConversions` int NOT NULL DEFAULT 0,
	`rank` int NOT NULL DEFAULT 0,
	`lastUpdatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_leaderboard_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_leaderboard_userId_unique` UNIQUE(`userId`)
);
