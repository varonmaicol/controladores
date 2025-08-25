-- CreateTable
CREATE TABLE `fruit` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(20) NOT NULL,
    `realse_date` DATE NOT NULL,
    `is_available` BOOLEAN NOT NULL DEFAULT true,
    `price` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
