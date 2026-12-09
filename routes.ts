import fetch from "node-fetch";

const USERS_URL = "https://www.usemodernfullstack.dev/api/v1/users";

export const routeHello = (): string => "Hello World!";

export const routeAPINames = async (): Promise<string> => {
  let data: responseItemType[];
  try {
    const response = await fetch(USERS_URL);
    data = (await response.json()) as responseItemType[];
  } catch (err) {
    return "Error";
  }

  return data
    .map((item) => `id: ${item.id}, name: ${item.name}`)
    .join("<br>");
};

const queryWeatherData = (query: WeatherQueryInterface): WeatherDetailType => ({
  zipcode: query.zipcode,
  weather: "sunny",
  temp: 35,
});

export const routeWeather = (query: WeatherQueryInterface): WeatherDetailType =>
  queryWeatherData(query);
