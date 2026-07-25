import express from 'express';
import { checkDbConnection } from './db/healthcheck';

const app = express();
export async function startServer() {
  await checkDbConnection();

  return app;
}
startServer();
