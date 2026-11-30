/*
  Warnings:

  - You are about to drop the `configTotal` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "facebook"."configTotal" DROP CONSTRAINT "configTotal_userId_fkey";

-- DropTable
DROP TABLE "facebook"."configTotal";

-- CreateTable
CREATE TABLE "facebook"."ConfigTotal" (
    "id" BIGSERIAL NOT NULL,
    "userId" BIGINT NOT NULL,
    "result" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConfigTotal_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "facebook"."ConfigTotal" ADD CONSTRAINT "ConfigTotal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "facebook"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
