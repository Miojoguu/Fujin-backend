
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


const validatePreferenceInputs = (data: {
  unitTemp?: any;
  unitSpeed?: any;
  hourFormat?: any;
}): string | null => {
  const { unitTemp, unitSpeed, hourFormat } = data;


  if (unitTemp && !["C", "F"].includes(unitTemp)) {
    return 'Invalid unitTemp. Must be "C" or "F".';
  }


  if (unitSpeed && !["mph", "kph"].includes(unitSpeed)) {
    return 'Invalid unitSpeed. Must be "mph" or "kph".';
  }

  if (hourFormat && !["h12", "h24"].includes(hourFormat)) {
    return 'Invalid hourFormat. Must be "h12" or "h24".';
  }

  return null; 
};

export const createUserPreference = async (req: Request, res: Response) => {

  const { userId } = req.params;
  const { unitTemp, unitSpeed, hourFormat, simplifiedMode } = req.body;


  const validationError = validatePreferenceInputs({
    unitTemp,
    unitSpeed,
    hourFormat,
  });
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  if (!userId) {
    return res
      .status(400)
      .json({ error: "userId (from URL parameter) is required" });
  }

  try {
    const preference = await prisma.userPreference.create({
      data: {
        userId,
        unitTemp,
        unitSpeed,
        hourFormat,
        simplifiedMode, 
      },
    });

    res.json(preference);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getUserPreferenceByUserId = async (
  req: Request,
  res: Response
) => {
  const { userId } = req.params; 
  const preference = await prisma.userPreference.findUnique({
    where: { userId },
  });
  if (!preference) {
    return res.status(404).json({ error: "Preferências não encontradas" });
  }
  res.json(preference);
};

export const updateUserPreferenceByUserId = async (
  req: Request,
  res: Response
) => {
  const { userId } = req.params; 
  const { unitTemp, unitSpeed, hourFormat, simplifiedMode } = req.body;


  const validationError = validatePreferenceInputs({
    unitTemp,
    unitSpeed,
    hourFormat,
  });
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const preference = await prisma.userPreference.upsert({
      where: { userId },
      update: {
        unitTemp,
        unitSpeed,
        hourFormat,
        simplifiedMode, 
      },
      create: {

        userId,
        unitTemp,
        unitSpeed,
        hourFormat,
        simplifiedMode, 
      },
    });

    res.json(preference);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};


export const getUserPreferences = async (_: Request, res: Response) => {
  const preferences = await prisma.userPreference.findMany();
  res.json(preferences);
};


export const getUserPreferenceById = async (req: Request, res: Response) => {
  const { id } = req.params; 
  const preference = await prisma.userPreference.findUnique({ where: { id } });
  if (!preference) {
    return res.status(404).json({ error: "Preference not found" });
  }
  res.json(preference);
};


export const updateUserPreference = async (req: Request, res: Response) => {
  const { id } = req.params; 
  const { unitTemp, unitSpeed, hourFormat, simplifiedMode } = req.body;


  const validationError = validatePreferenceInputs({
    unitTemp,
    unitSpeed,
    hourFormat,
  });
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    const preference = await prisma.userPreference.update({
      where: { id },
      data: {
        unitTemp,
        unitSpeed,
        hourFormat,
        simplifiedMode, 
      },
    });

    res.json(preference);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};


export const deleteUserPreference = async (req: Request, res: Response) => {
  const { id } = req.params; 

  try {
    await prisma.userPreference.delete({ where: { id } });
    res.json({ message: "Preference deleted" });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
