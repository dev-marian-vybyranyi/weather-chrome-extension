const OPEN_WEATHER_API_KEY = "e3af9ef60dcf15fd9ea0e2229a68ec40";

export async function fetchopenweatherData(city: string): Promise<any> {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPEN_WEATHER_API_KEY}`,
  );
  if (!res.ok) {
    throw new Error("City not found");
  }
  const data = await res.json();
  return data;
}
