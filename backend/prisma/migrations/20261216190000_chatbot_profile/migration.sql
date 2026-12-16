-- Extend the existing admin/owner record with the public portfolio profile used
-- by the database-backed chatbot. No new profile or social-links table needed.
ALTER TABLE "admins"
    ADD COLUMN "headline" TEXT,
    ADD COLUMN "bio" TEXT,
    ADD COLUMN "contactEmail" TEXT,
    ADD COLUMN "phone" TEXT,
    ADD COLUMN "whatsapp" TEXT,
    ADD COLUMN "location" TEXT,
    ADD COLUMN "websiteUrl" TEXT,
    ADD COLUMN "githubUrl" TEXT,
    ADD COLUMN "linkedinUrl" TEXT,
    ADD COLUMN "twitterUrl" TEXT,
    ADD COLUMN "facebookUrl" TEXT,
    ADD COLUMN "services" TEXT[] NOT NULL DEFAULT '{}',
    ADD COLUMN "achievements" TEXT[] NOT NULL DEFAULT '{}';
