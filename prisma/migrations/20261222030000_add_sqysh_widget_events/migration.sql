-- CreateTable
CREATE TABLE "SqyshWidgetEvent" (
    "id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "detail" TEXT,
    "page" TEXT NOT NULL,
    "device" TEXT NOT NULL,
    "sessionId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SqyshWidgetEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SqyshWidgetEvent_createdAt_idx" ON "SqyshWidgetEvent"("createdAt");
