-- AlterTable
ALTER TABLE "Case" ADD COLUMN     "doctorId" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "speciality" TEXT;

-- AddForeignKey
ALTER TABLE "Case" ADD CONSTRAINT "Case_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
