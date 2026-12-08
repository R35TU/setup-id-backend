-- CreateTable
CREATE TABLE "setups" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "estimated_budget" INTEGER NOT NULL,
    "is_completed" BOOLEAN NOT NULL DEFAULT true,
    "machine" TEXT NOT NULL,
    "monitor" TEXT NOT NULL,
    "keyboard" TEXT NOT NULL,
    "mouse" TEXT NOT NULL,
    "desk" TEXT NOT NULL,
    "other" TEXT,
    "description" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "setups_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "setups_category_idx" ON "setups"("category");

ALTER TABLE "public"."setups" ENABLE ROW LEVEL SECURITY;
