// Global type declarations shared across the project.
// This file has no top-level import/export, so its declarations are global.

type responseItemType = {
  id: string;
  name: string;
};

type WeatherDetailType = {
  zipcode: string;
  weather: string;
  temp?: number;
};

interface WeatherQueryInterface {
  zipcode: string;
}
