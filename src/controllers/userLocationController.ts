import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createUserLocation = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const { name, latitude: latString, longitude: longString } = req.body;

  if (!userId) {
    return res
      .status(400)
      .json({ error: "userId (from URL parameter) is required" });
  }

  if (!name || !latString || !longString) {
    return res
      .status(400)
      .json({ error: "name, latitude, and longitude are required" });
  }

  const latitude = parseFloat(latString);
  const longitude = parseFloat(longString);

  if (isNaN(latitude) || isNaN(longitude)) {
    return res
      .status(400)
      .json({ error: "latitude and longitude must be valid numbers" });
  }

  try {
    const location = await prisma.userLocation.create({
      data: {
        userId,
        name,
        latitude,
        longitude,
      },
    });
    res.status(201).json(location);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getUserLocationsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    const locations = await prisma.userLocation.findMany({
      where: { userId },
    });

    res.json(locations);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const updateUserLocation = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name cannot be empty" });
  }

  try {
    const location = await prisma.userLocation.update({
      where: { id },
      data: {
        name,
      },
    });
    res.json(location);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteUserLocation = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.userLocation.delete({
      where: { id },
    });
    res.json({ message: "Location deleted" });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
