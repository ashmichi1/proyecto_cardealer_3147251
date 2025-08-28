/*
  Warnings:

  - Added the required column `invertors_id` to the `usuarios` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `usuarios` ADD COLUMN `invertors_id` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `usuarios_invertors_id_fkey` FOREIGN KEY (`invertors_id`) REFERENCES `inventors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
