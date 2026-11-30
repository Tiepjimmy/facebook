-- CreateTable
CREATE TABLE "facebook"."configTotal" (
    "id" BIGSERIAL NOT NULL,
    "userId" BIGINT NOT NULL,
    "result" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "configTotal_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "facebook"."configTotal" ADD CONSTRAINT "configTotal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "facebook"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
