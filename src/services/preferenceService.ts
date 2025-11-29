
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


const defaults: {
  unitTemp: "C" | "F";
  unitSpeed: "kph" | "mph";
  hourFormat: "h12" | "h24";
} = {
  unitTemp: "C",
  unitSpeed: "mph",
  hourFormat: "h24",
};


export async function getPreferences(userId: string | undefined): Promise<{
  unitTemp: "C" | "F";
  unitSpeed: "kph" | "mph";
  hourFormat: "h12" | "h24";
}> {
  if (!userId) {
    return defaults; 
  }

  try {
    const preferences = await prisma.userPreference.findUnique({
      where: { userId: userId },
      select: { unitTemp: true, unitSpeed: true, hourFormat: true },
    });

    if (preferences) {
      
      return {
        unitTemp: preferences.unitTemp,
        unitSpeed: preferences.unitSpeed,
        hourFormat: preferences.hourFormat,
      };
    }


    return defaults; 
  } catch (error) {
    console.error("Erro ao buscar preferências, usando padrões:", error);
    return defaults; 
  }
}
