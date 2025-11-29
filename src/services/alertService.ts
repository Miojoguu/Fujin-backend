import cron from "node-cron";
import { PrismaClient, AlertOperator, UserAlert } from "@prisma/client";
import { Expo } from "expo-server-sdk";

const prisma = new PrismaClient();
const expo = new Expo();

const fieldTranslations: Record<string, string> = {
  temperature: "Temperatura",
  feelsLike: "Sensação Térmica",
  windSpeed: "Velocidade do Vento",
  humidity: "Umidade",
  rainProb: "Probabilidade de Chuva",
  uvIndex: "Índice UV",
  pressure: "Pressão",
  dewPoint: "Ponto de Orvalho",
};

const operatorTranslations: Record<string, string> = {
  GT: "maior que",
  GTE: "maior ou igual a",
  LT: "menor que",
  LTE: "menor ou igual a",
  EQ: "igual a",
};

const compareValues = (
  weatherValue: number,
  operator: AlertOperator,
  alertValue: number
): boolean => {
  switch (operator) {
    case "GT":
      return weatherValue > alertValue;
    case "GTE":
      return weatherValue >= alertValue;
    case "LT":
      return weatherValue < alertValue;
    case "LTE":
      return weatherValue <= alertValue;
    case "EQ":
      return weatherValue === alertValue;
    default:
      return false;
  }
};

const checkAlerts = async () => {
  console.log(`[${new Date().toISOString()}] Verificando alertas (Job 2)...`);

  try {
    const allAlerts = await prisma.userAlert.findMany({
      include: {
        location: {
          select: { name: true },
        },
      },
    });

    for (const alert of allAlerts) {
      const latestWeather = await prisma.weatherData.findFirst({
        where: { locationId: alert.locationId },
        orderBy: { timestamp: "desc" },
      });

      if (!latestWeather) {
        continue;
      }

      const valueToTest = (latestWeather as any)[alert.type];

      if (valueToTest === null || valueToTest === undefined) {
        continue;
      }

      const ruleMet = compareValues(
        valueToTest as number,
        alert.operator,
        alert.threshold
      );

      if (ruleMet) {
        await triggerNotification(
          alert,
          valueToTest as number,
          alert.location.name || "Localização"
        );

        try {
          await prisma.userAlert.delete({
            where: { id: alert.id },
          });
          console.log(`Alerta ${alert.id} removido com sucesso.`);
        } catch (deleteErr: any) {
          console.error(
            `Erro ao deletar alerta ${alert.id}:`,
            deleteErr.message
          );
        }
      }
    }
  } catch (error: any) {
    console.error(`[CRÍTICO] Job 2 falhou: ${error.message}`);
  }
};

const triggerNotification = async (
  alert: UserAlert,
  currentValue: number,
  locationName: string
) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: alert.userId },
      select: { pushToken: true },
    });

    if (!user || !user.pushToken) {
      console.warn(`Usuário ${alert.userId} sem push token.`);
      return;
    }

    const pushToken = user.pushToken;

    if (!Expo.isExpoPushToken(pushToken)) {
      console.error(`Push token inválido: ${pushToken}`);
      return;
    }

    const friendlyType = fieldTranslations[alert.type] || alert.type;
    const friendlyOp = operatorTranslations[alert.operator] || alert.operator;

    const title = `Alerta: ${locationName}`;
    const message = `${friendlyType} está ${friendlyOp} ${alert.threshold}. (Atual: ${currentValue})`;

    const messages = [
      {
        to: pushToken,
        sound: "default" as "default",
        title: title,
        body: message,
        data: { locationId: alert.locationId },
        channelId: "default",
      },
    ];

    console.log("Enviando notificação:", JSON.stringify(messages));

    await expo.sendPushNotificationsAsync(messages);

    console.log(`Notificação enviada para ${alert.userId}.`);
  } catch (error: any) {
    console.error(`Falha ao enviar notificação: ${error.message}`);
  }
};

export const startAlertService = () => {
  console.log(
    "Serviço de Alertas (Job 2) iniciado. Verificando a cada 1 minuto (MODO DE TESTE)."
  );

  cron.schedule("* * * * *", checkAlerts, {
    timezone: "America/Sao_Paulo",
  });
};
