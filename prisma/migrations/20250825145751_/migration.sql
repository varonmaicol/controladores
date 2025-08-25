-- CreateTable
CREATE TABLE `coins` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `value` VARCHAR(6) NOT NULL,
    `realse_date` DATE NOT NULL,
    `is_available` BOOLEAN NOT NULL DEFAULT true,
    `amount` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
