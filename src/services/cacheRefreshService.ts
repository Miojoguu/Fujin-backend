
import cron from "node-cron";
import { PrismaClient } from "@prisma/client";
import { updateCacheForLocation } from "./weatherCacheService";

const prisma = new PrismaClient();


const runCacheUpdate = async () => {
  console.log(
    `[${new Date().toISOString()}] Iniciando Job 1: Atualização de Cache...`
  );


  const locations = await prisma.userLocation.findMany({
    select: { id: true, name: true }, 
  });

  console.log(`Encontradas ${locations.length} localizações para atualizar.`);

 
  for (const location of locations) {
    try {
      console.log(`Atualizando cache para: ${location.name} (${location.id})`);
      await updateCacheForLocation(location.id);
      console.log(`Cache para ${location.name} atualizado.`);


      await new Promise((resolve) => setTimeout(resolve, 5000)); 
    } catch (error: any) {
      console.error(
        `Falha ao atualizar cache para ${location.name}: ${error.message}`
      );

    }
  }

  console.log(
    `[${new Date().toISOString()}] Job 1: Atualização de Cache concluída.`
  );
};


export const startCacheRefreshService = () => {
  console.log(
    "Serviço de Atualização de Cache (Job 1) iniciado. Rodando a cada 30 minutos."
  );


  cron.schedule("*/30 * * * *", runCacheUpdate, {

    timezone: "America/Sao_Paulo", 
  });


  runCacheUpdate();
};
