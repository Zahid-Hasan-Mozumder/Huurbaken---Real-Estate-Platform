-- CreateEnum
CREATE TYPE "PropertyType" AS ENUM ('APARTMENT', 'SINGLE_FAMILY_HOME', 'MULTI_UNIT_BUILDING', 'ROOM_RENTAL', 'MIXED_USE', 'PORTFOLIO', 'OTHER');

-- CreateTable
CREATE TABLE "property_submissions" (
    "id" TEXT NOT NULL,
    "fullName" VARCHAR(120) NOT NULL,
    "email" VARCHAR(254) NOT NULL,
    "phone" VARCHAR(40) NOT NULL,
    "propertyAddress" VARCHAR(250) NOT NULL,
    "propertyType" "PropertyType" NOT NULL,
    "numberOfUnits" INTEGER,
    "currentlyRented" BOOLEAN NOT NULL,
    "additionalInfo" TEXT,
    "privacyConsent" BOOLEAN NOT NULL,
    "privacyConsentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "locale" VARCHAR(5) NOT NULL DEFAULT 'nl',
    "submissionHash" VARCHAR(64) NOT NULL,
    "ipHash" VARCHAR(64),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "property_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "property_photos" (
    "id" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "storageKey" VARCHAR(500),
    "fileName" VARCHAR(255) NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "property_photos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "property_submissions_email_idx" ON "property_submissions"("email");

-- CreateIndex
CREATE INDEX "property_submissions_submissionHash_createdAt_idx" ON "property_submissions"("submissionHash", "createdAt");

-- CreateIndex
CREATE INDEX "property_submissions_createdAt_idx" ON "property_submissions"("createdAt");

-- CreateIndex
CREATE INDEX "property_photos_submissionId_idx" ON "property_photos"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "property_photos_submissionId_sortOrder_key" ON "property_photos"("submissionId", "sortOrder");

-- AddForeignKey
ALTER TABLE "property_photos" ADD CONSTRAINT "property_photos_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "property_submissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
