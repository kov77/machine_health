import express, { Express } from "express";
import { setupRoutes } from './routes';

export const setupApp = (app: Express) => {
  app.use(express.json());

  setupRoutes(app);

  app.get("/", (req, res) => {
    res.status(200).send("Hello world!");
  });

  return app;
};
