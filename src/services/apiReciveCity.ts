

import axios from "axios";
import {
  LocationSearchResult,
  WeatherData,

  ForecastApiResponse,
  ForecastDay,
} from "../interfaces/interface_apiReciveCity";


export async function autoComplete(
  city: string
): Promise<LocationSearchResult[]> {
  const url = process.env.WEATHER_API_KEY_SEARCH + city;
  try {
    const response = await axios.get<LocationSearchResult[]>(url);
    return response.data;
  } catch (error) {
    console.error("Ocorreu um erro inesperado:", error);
    throw error;
  }
}

export async function meteorologicalCurentDataById(
  id: string
): Promise<WeatherData> {
  try {
  
    const url =
      process.env.WEATHER_API_KEY_CURENT + `id:${id}` + "&lang=pt&aqi=yes";
    console.log(url);

    const response = await axios.get<WeatherData>(url);
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error("Erro ao buscar dados meteorológicos:", error);
    throw error;
  }
}

export async function meteorologicalCurentDataByLatLong(
  lat: string,
  long: string
): Promise<WeatherData> {
  try {
    
    const url =
      process.env.WEATHER_API_KEY_CURENT +
      `${lat},${long}` + 
      "&lang=pt&aqi=yes";
    console.log(url);
    const response = await axios.get<WeatherData>(url);
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error("Ocorreu um erro inesperado:", error);
    throw error;
  }
}

export async function meteorologicalForecastDataById(
  id: string
): Promise<ForecastDay[]> {
 
  try {
   
    const url =
      process.env.WEATHER_API_KEY_FORECAST +
      `id:${id}` +
      `&days=8&lang=pt&aqi=yes`;
    console.log(url);

    const response = await axios.get<ForecastApiResponse>(url);
    console.log(response.data);


    const forecastDays: ForecastDay[] =
      response.data.forecast.forecastday.slice(1);

    return forecastDays;
  } catch (error) {
    console.error("Erro ao buscar dados meteorológicos:", error);
    throw error;
  }
}

export async function meteorologicalForecastDataByLatLong(
  lat: string,
  long: string
): Promise<ForecastDay[]> {

  try {

    const url =
      process.env.WEATHER_API_KEY_FORECAST +
      `${lat},${long}` + 
      `&days=8&lang=pt&aqi=yes`;
    console.log(url);
    const response = await axios.get<ForecastApiResponse>(url);
    console.log(response.data);


    const forecastDays: ForecastDay[] =
      response.data.forecast.forecastday.slice(1);

    return forecastDays;
  } catch (error) {
    console.error("Ocorreu um erro inesperado:", error);
    throw error;
  }
}

export async function getFullForecastDataByLatLong(
  lat: string,
  long: string
): Promise<ForecastApiResponse> {

  try {
    const url =
      process.env.WEATHER_API_KEY_FORECAST +
      `${lat},${long}` + 
      `&days=8&lang=pt&aqi=yes`;
    console.log(url);

    const response = await axios.get<ForecastApiResponse>(url);
    console.log(response.data);

    return response.data; 
  } catch (error) {
    console.error("Ocorreu um erro inesperado:", error);
    throw error;
  }
}

export async function meteorologicalHistoryDataById(
  id: string,
  date: string
): Promise<ForecastApiResponse> {
  try {
    const url =
      process.env.WEATHER_API_KEY_HISTORY + `id:${id}` + `&dt=${date}&lang=pt`;

    console.log("History URL (ID):", url);

    const response = await axios.get<ForecastApiResponse>(url);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar histórico por ID:", error);
    throw error;
  }
}

export async function meteorologicalHistoryDataByLatLong(
  lat: string,
  long: string,
  date: string
): Promise<ForecastApiResponse> {
  try {

    const url =
      process.env.WEATHER_API_KEY_HISTORY +
      `${lat},${long}` +
      `&dt=${date}&lang=pt`;

    console.log("History URL (LatLong):", url);

    const response = await axios.get<ForecastApiResponse>(url);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar histórico por LatLong:", error);
    throw error;
  }
}
