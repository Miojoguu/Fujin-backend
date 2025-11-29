

export interface LocationSearchResult {
  id: number;
  name: string;
  country: string;
}



export interface AirQualityData {
  co: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  "us-epa-index": number;
}


export interface WeatherData {
  location: {
    name: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    last_updated_epoch: number;
    temp_c: number;
    temp_f: number; 
    feelslike_c: number;
    feelslike_f: number; 
    wind_mph: number; 
    wind_kph: number;
    wind_dir: string;
    humidity: number;
    pressure_mb: number;
    precip_mm: number;
    uv: number;
    dewpoint_c: number;
    dewpoint_f: number;
    condition: {
      text: string;
      icon: string;
    };
    air_quality: AirQualityData;
  };
}




export interface HourlyData {
  time_epoch: number;
  time: string;
  temp_c: number;
  temp_f: number; 
  wind_kph: number;
  wind_mph: number; 
  humidity: number;
  chance_of_rain: number;
  feelslike_c: number; 
  feelslike_f: number; 
  precip_mm: number;
  precip_in: number;
  condition: {
    text: string;
    icon: string;
  };
}

export interface AstroData {
  sunrise: string;
  sunset: string;
  moon_phase: string;
}


export interface DayData {
  maxtemp_c: number;
  maxtemp_f: number; 
  mintemp_c: number;
  mintemp_f: number; 
  avgtemp_c: number;
  avgtemp_f: number; 
  maxwind_kph: number; 
  maxwind_mph: number; 
  daily_chance_of_rain: number;
  daily_will_it_rain: number;
  avghumidity: number;
  uv: number;
  totalprecip_mm: number;
  totalprecip_in: number;
  condition: {
    text: string;
    icon: string;
  };
}

export interface ForecastDay {
  date: string;
  date_epoch: number;
  day: DayData;
  astro: AstroData;
  hour: HourlyData[];
}

export interface ForecastApiResponse {
  location: {
    name: string;
    region: string;
    country: string;
  };
  current: WeatherData["current"];
  forecast: {
    forecastday: ForecastDay[];
  };
}
