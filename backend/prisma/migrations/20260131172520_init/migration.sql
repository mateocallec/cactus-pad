-- CreateTable
CREATE TABLE "pads" (
    "pk" SERIAL NOT NULL,
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "is_protected" BOOLEAN NOT NULL DEFAULT false,
    "password_hash" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "expires_at" TIMESTAMP(3),

    CONSTRAINT "pads_pkey" PRIMARY KEY ("pk")
);

-- CreateIndex
CREATE UNIQUE INDEX "pads_id_key" ON "pads"("id");

-- CreateIndex
CREATE UNIQUE INDEX "pads_slug_key" ON "pads"("slug");
