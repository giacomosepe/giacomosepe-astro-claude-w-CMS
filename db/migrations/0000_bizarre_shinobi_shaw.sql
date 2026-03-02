CREATE TABLE `content` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`page` text NOT NULL,
	`section` text NOT NULL,
	`field` text NOT NULL,
	`value_en` text NOT NULL,
	`value_it` text,
	`status` text DEFAULT 'draft',
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `translation_reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`content_id` integer,
	`suggestion_it` text,
	`feedback` text,
	`approved` integer DEFAULT 0,
	`created_at` text NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE no action
);
