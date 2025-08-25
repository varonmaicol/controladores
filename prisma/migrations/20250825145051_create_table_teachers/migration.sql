-- CreateTable
CREATE TABLE `teachers` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(6) NOT NULL,
    `realse_date` DATE NOT NULL,
    `is_available` BOOLEAN NOT NULL DEFAULT true,
    `asignatures` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
