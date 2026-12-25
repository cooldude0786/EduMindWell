CREATE TYPE "MindsetAudience" AS ENUM ('STUDENT', 'PARENT', 'PROFESSIONAL');

CREATE TABLE "MindsetWorkshop" (
    "id" TEXT NOT NULL,
    "audience" "MindsetAudience" NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "tagline" TEXT,
    "ageRange" TEXT,
    "image" TEXT NOT NULL,
    "imageAlt" TEXT NOT NULL,
    "sourceNote" TEXT,
    "content" JSONB,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MindsetWorkshop_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "MindsetWorkshop_audience_slug_key" ON "MindsetWorkshop"("audience", "slug");
CREATE INDEX "MindsetWorkshop_audience_isPublished_sortOrder_idx" ON "MindsetWorkshop"("audience", "isPublished", "sortOrder");
