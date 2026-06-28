/*
  Warnings:

  - You are about to drop the column `jumlah` on the `Tagihan` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `Pembayaran` table without a default value. This is not possible if the table is not empty.
  - Added the required column `jatuhTempo` to the `Tagihan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total` to the `Tagihan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Tagihan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Pembayaran" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "metode" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Tagihan" DROP COLUMN "jumlah",
ADD COLUMN     "jatuhTempo" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "total" INTEGER NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "bulan" SET DATA TYPE TEXT,
ALTER COLUMN "status" SET DEFAULT 'BELUM BAYAR';
