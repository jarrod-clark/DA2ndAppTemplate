/*
  Warnings:

  - Made the column `pdm` on table `Case` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."Case" ALTER COLUMN "pdm" SET NOT NULL,
ALTER COLUMN "pdm" SET DEFAULT false,
ALTER COLUMN "enteredDateTime" SET DEFAULT CURRENT_TIMESTAMP;
