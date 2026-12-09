import express, { Request, Response } from "express";
import { routeHello, routeAPINames, routeWeather } from "./routes.js";

const server = express();
const port = 3000;

server.get("/hello", (_req: Request, res: Response): void => {
  res.send(routeHello());
});

server.get(
  "/api/names",
  async (_req: Request, res: Response): Promise<void> => {
    try {
      const response = await routeAPINames();
      res.send(response);
    } catch (err) {
      console.log(err);
    }
  }
);

server.get(
  "/api/weather/:zipcode",
  (req: Request, res: Response): void => {
    const response = routeWeather({ zipcode: req.params.zipcode });
    res.send(response);
  }
);

server.listen(port, (): void => {
  console.log("Listening on " + port);
});
