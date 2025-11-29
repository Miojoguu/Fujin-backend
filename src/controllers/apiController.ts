import { Request, Response } from "express";
import {
  autoComplete,
  meteorologicalCurentDataById,
  meteorologicalCurentDataByLatLong,
  meteorologicalForecastDataById,
  meteorologicalForecastDataByLatLong,
  meteorologicalHistoryDataById,
  meteorologicalHistoryDataByLatLong,
} from "../services/apiReciveCity";
import {
  ForecastDay,
  LocationSearchResult,
  WeatherData,
} from "../interfaces/interface_apiReciveCity";

import { getPreferences } from "../services/preferenceService";

export const reciveCity = async (req: Request, res: Response) => {
  try {
    const city = req.params.city;
    const array: LocationSearchResult[] = await autoComplete(city);

    const mappedArray = array.slice(0, 8).map((item, index) => ({
      id: item.id.toString(),
      name: `${item.name}, ${item.country}`,
    }));

    res.status(200).json(mappedArray);
  } catch (error) {
    console.error("Erro ao receber cidades:", error);
    res.status(500).json({ error: "Erro ao buscar cidades" });
  }
};

export const CurentDataById = async (req: Request, res: Response) => {
  try {
    const id = req.query.id as string;
    const userId = req.query.userId as string | undefined;

    const prefs = await getPreferences(userId);

    const data: WeatherData = await meteorologicalCurentDataById(id);

    const responseData = {

      name: data.location.name,
      country: data.location.country,
      lat: data.location.lat,
      long: data.location.lon, 


      temp: prefs.unitTemp === "C" ? data.current.temp_c : data.current.temp_f,
      feelslike:
        prefs.unitTemp === "C"
          ? data.current.feelslike_c
          : data.current.feelslike_f,


      dewpoint:
        prefs.unitTemp === "C"
          ? data.current.dewpoint_c
          : data.current.dewpoint_f,
      dewpoint_c: data.current.dewpoint_c,

      wind:
        prefs.unitSpeed === "kph"
          ? data.current.wind_kph
          : data.current.wind_mph,

      humidity: data.current.humidity,
      condition: data.current.condition,


      wind_dir: data.current.wind_dir,
      precip_mm: data.current.precip_mm,
      uv: data.current.uv,
      pressure_mb: data.current.pressure_mb,
      air_quality: data.current.air_quality,

      speedUnit: prefs.unitSpeed,
      tempUnit: prefs.unitTemp,
    };

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Erro ao buscar dados meteorológicos:", error);
    res.status(500).json({ error: "Erro ao buscar dados meteorológicos" });
  }
};

export const CurentDataByLatLong = async (req: Request, res: Response) => {
  try {
    const latitude = req.query.lat as string;
    const longitude = req.query.long as string;
    const userId = req.query.userId as string | undefined;

    const prefs = await getPreferences(userId);

    const data: WeatherData = await meteorologicalCurentDataByLatLong(
      latitude,
      longitude
    );

    const responseData = {
      name: data.location.name,
      country: data.location.country,
      temp: prefs.unitTemp === "C" ? data.current.temp_c : data.current.temp_f,
      feelslike:
        prefs.unitTemp === "C"
          ? data.current.feelslike_c
          : data.current.feelslike_f,
      wind:
        prefs.unitSpeed === "kph"
          ? data.current.wind_kph
          : data.current.wind_mph,
      humidity: data.current.humidity,
      condition: data.current.condition,


      wind_dir: data.current.wind_dir,
      dewpoint:
        prefs.unitTemp === "C"
          ? data.current.dewpoint_c
          : data.current.dewpoint_f,
      precip_mm: data.current.precip_mm,
      uv: data.current.uv,
      pressure_mb: data.current.pressure_mb,
      air_quality: data.current.air_quality,

      speedUnit: prefs.unitSpeed,
      tempUnit: prefs.unitTemp,
    };

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Erro ao buscar dados meteorológicos:", error);
    res.status(500).json({ error: "Erro ao buscar dados meteorológicos" });
  }
};

export const forecastDataByLatLong = async (req: Request, res: Response) => {
  try {
    const latitude = req.query.lat as string;
    const longitude = req.query.long as string;
    const userId = req.query.userId as string | undefined;
    const prefs = await getPreferences(userId);

    const data: ForecastDay[] = await meteorologicalForecastDataByLatLong(
      latitude,
      longitude
    );

    const responseData = data.map((day) => {
      const date = new Date(day.date_epoch * 1000);
      const dayOfWeek = date.toLocaleDateString("pt-BR", {
        weekday: "short",
        timeZone: "UTC",
      });

      return {
        day_of_week: dayOfWeek,
        avgtemp:
          prefs.unitTemp === "C"
            ? day.day.avgtemp_c.toFixed(1)
            : day.day.avgtemp_f.toFixed(1),
        condition: day.day.condition,

        astro: day.astro,
        tempUnit: prefs.unitTemp,
      };
    });
    console.log(responseData);
    res.status(200).json(responseData);
  } catch (error) {
    console.error("Erro ao buscar dados meteorológicos:", error);
    res.status(500).json({ error: "Erro ao buscar dados meteorológicos" });
  }
};

export const forecastDataById = async (req: Request, res: Response) => {
  try {
    const id = req.query.id as string;
    const userId = req.query.userId as string | undefined;
    const prefs = await getPreferences(userId);

    const data: ForecastDay[] = await meteorologicalForecastDataById(id);

    const responseData = data.map((day) => {
      const date = new Date(day.date_epoch * 1000);
      const dayOfWeek = date.toLocaleDateString("pt-BR", {
        weekday: "short",
        timeZone: "UTC",
      });

      return {
        day_of_week: dayOfWeek,
        avgtemp:
          prefs.unitTemp === "C"
            ? day.day.avgtemp_c.toFixed(1)
            : day.day.avgtemp_f.toFixed(1),
        condition: day.day.condition,

        astro: day.astro,
        tempUnit: prefs.unitTemp,
      };
    });

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Erro ao buscar dados meteorológicos:", error);
    res.status(500).json({ error: "Erro ao buscar dados meteorológicos" });
  }
};


const isValidHistoryDate = (dateString: string): boolean => {

  const inputDate = new Date(dateString);
  const today = new Date();


  inputDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);


  const diffTime = today.getTime() - inputDate.getTime();

  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  if (diffDays < 0) return false; 
  if (diffDays > 365) return false; 

  return true;
};



export const getHistoryDataById = async (req: Request, res: Response) => {
  try {
    const id = req.query.id as string;
    const date = req.query.date as string; 
    const userId = req.query.userId as string | undefined;
    const hourStr = req.query.hour as string | undefined;

    if (!date) {
      return res
        .status(400)
        .json({ error: "Date parameter (yyyy-MM-dd) is required." });
    }

    if (!isValidHistoryDate(date)) {
      return res.status(400).json({
        error:
          "Invalid date. Date must be within the last 365 days and cannot be in the future.",
      });
    }

    const prefs = await getPreferences(userId);
    const data = await meteorologicalHistoryDataById(id, date);
    const dayHistory = data.forecast.forecastday[0];

    let responseData;

    if (hourStr !== undefined && hourStr !== "") {

      const hourIndex = parseInt(hourStr);

      if (isNaN(hourIndex) || hourIndex < 0 || hourIndex > 23) {
        return res
          .status(400)
          .json({ error: "Hour must be an integer between 0 and 23." });
      }

      const specificHourData = dayHistory.hour[hourIndex];

      if (!specificHourData) {
        return res
          .status(404)
          .json({ error: "Data not found for this specific hour." });
      }

      responseData = {
        mode: "hourly", 
        date: specificHourData.time, 
        temp:
          prefs.unitTemp === "C"
            ? specificHourData.temp_c
            : specificHourData.temp_f,
        condition: specificHourData.condition,
        wind:
          prefs.unitSpeed === "kph"
            ? specificHourData.wind_kph
            : specificHourData.wind_mph,
        humidity: specificHourData.humidity,
        precip:
          prefs.unitTemp === "C"
            ? specificHourData.precip_mm
            : specificHourData.precip_in, 
        tempUnit: prefs.unitTemp,
        speedUnit: prefs.unitSpeed,
      };
    } else {

      responseData = {
        mode: "daily_avg", 
        date: dayHistory.date,
        avgtemp:
          prefs.unitTemp === "C"
            ? dayHistory.day.avgtemp_c
            : dayHistory.day.avgtemp_f,
        mintemp:
          prefs.unitTemp === "C"
            ? dayHistory.day.mintemp_c
            : dayHistory.day.mintemp_f,
        maxtemp:
          prefs.unitTemp === "C"
            ? dayHistory.day.maxtemp_c
            : dayHistory.day.maxtemp_f,
        will_it_rain: dayHistory.day.daily_will_it_rain,
        totalprecip:
          prefs.unitTemp === "C"
            ? dayHistory.day.totalprecip_mm
            : dayHistory.day.totalprecip_in,
        condition: dayHistory.day.condition,
        tempUnit: prefs.unitTemp,
      };
    }

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Erro ao buscar histórico:", error);
    res.status(500).json({ error: "Erro ao buscar dados históricos." });
  }
};

export const getHistoryDataByLatLong = async (req: Request, res: Response) => {
  try {
    const lat = req.query.lat as string;
    const long = req.query.long as string;
    const date = req.query.date as string;
    const userId = req.query.userId as string | undefined;

    const hourStr = req.query.hour as string | undefined;

    if (!date) {
      return res
        .status(400)
        .json({ error: "Date parameter (yyyy-MM-dd) is required." });
    }

    if (!isValidHistoryDate(date)) {
      return res.status(400).json({
        error:
          "Invalid date. Date must be within the last 365 days and cannot be in the future.",
      });
    }

    const prefs = await getPreferences(userId);
    const data = await meteorologicalHistoryDataByLatLong(lat, long, date);
    const dayHistory = data.forecast.forecastday[0];

    let responseData;

    if (hourStr !== undefined && hourStr !== "") {
      const hourIndex = parseInt(hourStr);

      if (isNaN(hourIndex) || hourIndex < 0 || hourIndex > 23) {
        return res
          .status(400)
          .json({ error: "Hour must be an integer between 0 and 23." });
      }

      const specificHourData = dayHistory.hour[hourIndex];

      responseData = {
        location: { name: data.location.name, country: data.location.country },
        mode: "hourly",
        date: specificHourData.time,
        temp:
          prefs.unitTemp === "C"
            ? specificHourData.temp_c
            : specificHourData.temp_f,
        condition: specificHourData.condition,
        wind:
          prefs.unitSpeed === "kph"
            ? specificHourData.wind_kph
            : specificHourData.wind_mph,
        humidity: specificHourData.humidity,
        tempUnit: prefs.unitTemp,
      };
    } else {
      responseData = {
        location: { name: data.location.name, country: data.location.country },
        mode: "daily_avg",
        date: dayHistory.date,
        avgtemp:
          prefs.unitTemp === "C"
            ? dayHistory.day.avgtemp_c
            : dayHistory.day.avgtemp_f,
        mintemp:
          prefs.unitTemp === "C"
            ? dayHistory.day.mintemp_c
            : dayHistory.day.mintemp_f,
        maxtemp:
          prefs.unitTemp === "C"
            ? dayHistory.day.maxtemp_c
            : dayHistory.day.maxtemp_f,
        will_it_rain: dayHistory.day.daily_will_it_rain,
        condition: dayHistory.day.condition,
        tempUnit: prefs.unitTemp,
      };
    }

    res.status(200).json(responseData);
  } catch (error) {
    console.error("Erro ao buscar histórico:", error);
    res.status(500).json({ error: "Erro ao buscar dados históricos." });
  }
};
