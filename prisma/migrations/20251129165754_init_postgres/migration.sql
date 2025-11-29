-- CreateEnum
CREATE TYPE "TemperatureUnit" AS ENUM ('C', 'F');

-- CreateEnum
CREATE TYPE "SpeedUnit" AS ENUM ('kph', 'mph');

-- CreateEnum
CREATE TYPE "HourFormat" AS ENUM ('h12', 'h24');

-- CreateEnum
CREATE TYPE "AlertOperator" AS ENUM ('GT', 'LT', 'GTE', 'LTE', 'EQ');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "password_hash" TEXT,
    "provider" TEXT NOT NULL DEFAULT 'local',
    "provider_id" TEXT,
    "pushToken" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "unitTemp" "TemperatureUnit" NOT NULL DEFAULT 'C',
    "unitSpeed" "SpeedUnit" NOT NULL DEFAULT 'mph',
    "hourFormat" "HourFormat" NOT NULL DEFAULT 'h24',
    "simplifiedMode" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "UserPreference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserLocation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "UserLocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WeatherData" (
    "id" TEXT NOT NULL,
    "locationId" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "temperature" DOUBLE PRECISION,
    "feelsLike" DOUBLE PRECISION,
    "humidity" INTEGER,
    "windSpeed" DOUBLE PRECISION,
    "windDirection" TEXT,
    "rainProb" DOUBLE PRECISION,
    "uvIndex" DOUBLE PRECISION,
    "pressure" DOUBLE PRECISION,
    "dewPoint" DOUBLE PRECISION,
    "conditionText" TEXT,
    "iconUrl" TEXT,

    CONSTRAINT "WeatherData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AirQuality" (
    "id" TEXT NOT NULL,
    "weatherDataId" TEXT NOT NULL,
    "co" DOUBLE PRECISION,
    "no2" DOUBLE PRECISION,
    "o3" DOUBLE PRECISION,
    "so2" DOUBLE PRECISION,
    "pm2_5" DOUBLE PRECISION,
    "pm10" DOUBLE PRECISION,
    "usEpaIndex" INTEGER,

    CONSTRAINT "AirQuality_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Forecast" (
    "id" TEXT NOT NULL,
    "weatherDataId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "minTemp" DOUBLE PRECISION,
    "maxTemp" DOUBLE PRECISION,
    "rainProb" DOUBLE PRECISION,
    "humidity" INTEGER,
    "uvIndex" DOUBLE PRECISION,
    "sunrise" TEXT,
    "sunset" TEXT,
    "moonPhase" TEXT,

    CONSTRAINT "Forecast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HourlyForecast" (
    "id" TEXT NOT NULL,
    "forecastId" TEXT NOT NULL,
    "time" TIMESTAMP(3) NOT NULL,
    "temp" DOUBLE PRECISION,
    "windSpeed" DOUBLE PRECISION,
    "humidity" INTEGER,
    "rainProb" INTEGER,
    "condition" TEXT,
    "iconUrl" TEXT,

    CONSTRAINT "HourlyForecast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserAlert" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "locationId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "threshold" DOUBLE PRECISION NOT NULL,
    "operator" "AlertOperator" NOT NULL,
    "timeOfDay" TEXT,

    CONSTRAINT "UserAlert_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OfficialAlert" (
    "id" TEXT NOT NULL,
    "regionCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OfficialAlert_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_pushToken_key" ON "User"("pushToken");

-- CreateIndex
CREATE UNIQUE INDEX "User_provider_provider_id_key" ON "User"("provider", "provider_id");

-- CreateIndex
CREATE UNIQUE INDEX "UserPreference_userId_key" ON "UserPreference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AirQuality_weatherDataId_key" ON "AirQuality"("weatherDataId");

-- AddForeignKey
ALTER TABLE "UserPreference" ADD CONSTRAINT "UserPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserLocation" ADD CONSTRAINT "UserLocation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WeatherData" ADD CONSTRAINT "WeatherData_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "UserLocation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AirQuality" ADD CONSTRAINT "AirQuality_weatherDataId_fkey" FOREIGN KEY ("weatherDataId") REFERENCES "WeatherData"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Forecast" ADD CONSTRAINT "Forecast_weatherDataId_fkey" FOREIGN KEY ("weatherDataId") REFERENCES "WeatherData"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HourlyForecast" ADD CONSTRAINT "HourlyForecast_forecastId_fkey" FOREIGN KEY ("forecastId") REFERENCES "Forecast"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAlert" ADD CONSTRAINT "UserAlert_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAlert" ADD CONSTRAINT "UserAlert_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "UserLocation"("id") ON DELETE CASCADE ON UPDATE CASCADE;
