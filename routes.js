var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import fetch from "node-fetch";
const USERS_URL = "https://www.usemodernfullstack.dev/api/v1/users";
export const routeHello = () => "Hello World!";
export const routeAPINames = () => __awaiter(void 0, void 0, void 0, function* () {
    let data;
    try {
        const response = yield fetch(USERS_URL);
        data = (yield response.json());
    }
    catch (err) {
        return "Error";
    }
    return data
        .map((item) => `id: ${item.id}, name: ${item.name}`)
        .join("<br>");
});
const queryWeatherData = (query) => ({
    zipcode: query.zipcode,
    weather: "sunny",
    temp: 35,
});
export const routeWeather = (query) => queryWeatherData(query);
