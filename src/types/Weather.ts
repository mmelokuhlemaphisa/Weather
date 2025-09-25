export type WeatherData = {
  city: string;
  temp: number;
  humidity: number;
  wind: number;
  description: string;
};




export type ForecastData = {
  hourly: {
    dt: number;
    temp: number;
    weather: { description: string; icon: string }[];
  }[];
  daily: {
    dt: number;
    temp: { day: number; min: number; max: number };
    weather: { description: string; icon: string }[];
  }[];
};