import express, { Express } from "express";
import cors from "cors";
import { setupRoutes } from './routes';

export const setupApp = (app: Express) => {
  app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  app.use(express.json());

  setupRoutes(app);

  app.get("/", (req, res) => {
    res.status(200).send("Hello world!");
  });

  return app;
};
