-- CreateTable
CREATE TABLE "SavedUser" (
    "id" SERIAL NOT NULL,
    "gender" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "SavedUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Name" (
    "id" SERIAL NOT NULL,
    "first" TEXT NOT NULL,
    "last" TEXT NOT NULL,
    "savedUserId" INTEGER,

    CONSTRAINT "Name_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Location" (
    "id" SERIAL NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "savedUserId" INTEGER,

    CONSTRAINT "Location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Picture" (
    "id" SERIAL NOT NULL,
    "large" TEXT NOT NULL,
    "savedUserId" INTEGER,

    CONSTRAINT "Picture_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Coordinate" (
    "id" SERIAL NOT NULL,
    "locationId" INTEGER NOT NULL,
    "latitude" TEXT NOT NULL,
    "longitude" TEXT NOT NULL,

    CONSTRAINT "Coordinate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SavedUser_email_key" ON "SavedUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Name_savedUserId_key" ON "Name"("savedUserId");

-- CreateIndex
CREATE UNIQUE INDEX "Location_savedUserId_key" ON "Location"("savedUserId");

-- CreateIndex
CREATE UNIQUE INDEX "Picture_savedUserId_key" ON "Picture"("savedUserId");

-- CreateIndex
CREATE UNIQUE INDEX "Coordinate_locationId_key" ON "Coordinate"("locationId");

-- AddForeignKey
ALTER TABLE "Name" ADD CONSTRAINT "Name_savedUserId_fkey" FOREIGN KEY ("savedUserId") REFERENCES "SavedUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Location" ADD CONSTRAINT "Location_savedUserId_fkey" FOREIGN KEY ("savedUserId") REFERENCES "SavedUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Picture" ADD CONSTRAINT "Picture_savedUserId_fkey" FOREIGN KEY ("savedUserId") REFERENCES "SavedUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Coordinate" ADD CONSTRAINT "Coordinate_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
