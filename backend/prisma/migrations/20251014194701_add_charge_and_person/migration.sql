/*
  Warnings:

  - You are about to drop the `Test` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."Test";

-- CreateTable
CREATE TABLE "public"."Charge" (
    "id" SERIAL NOT NULL,
    "statute" TEXT NOT NULL,
    "charge" TEXT NOT NULL,

    CONSTRAINT "Charge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Person" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false,
    "role" TEXT NOT NULL,
    "bridgeRecommendations" BOOLEAN NOT NULL DEFAULT false,
    "bridgeNotes" BOOLEAN NOT NULL DEFAULT false,
    "declineProsecution" BOOLEAN NOT NULL DEFAULT false,
    "felonyDowngrades" BOOLEAN NOT NULL DEFAULT false,
    "federalCharges" BOOLEAN NOT NULL DEFAULT false,
    "fourZeroThree" BOOLEAN NOT NULL DEFAULT false,
    "openerReport" BOOLEAN NOT NULL DEFAULT false,
    "pdm" BOOLEAN NOT NULL DEFAULT false,
    "pvHold" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Person_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Person_email_key" ON "public"."Person"("email");
