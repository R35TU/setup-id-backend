import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express, { type Express, type Request, type Response } from 'express';
import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

let cachedServer: Express | null = null;
let initPromise: Promise<Express> | null = null;

async function getServer(): Promise<Express> {
  if (cachedServer) return cachedServer;
  if (!initPromise) {
    initPromise = (async () => {
      const expressApp = express();
      const nestApp = await NestFactory.create(
        AppModule,
        new ExpressAdapter(expressApp),
      );
      configureApp(nestApp);
      await nestApp.init();
      cachedServer = expressApp;
      return expressApp;
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export default async function handler(
  req: Request,
  res: Response,
): Promise<void> {
  const server = await getServer();
  server(req, res);
}
