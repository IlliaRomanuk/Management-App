import { NextFunction, Request, Response } from 'express';
import express from 'express';
import usersRouter from './routes/users.routes';
import 'dotenv/config';

class Server {
  private port: number;
  private app: express.Application;

  constructor(port: number) {
    this.port = port;
    this.app = express();
    this.configureMiddleware();
    this.configureRoutes();
  }
  start(): void {
    this.app.listen(this.port, () => {
      console.log(`Server is running on http://localhost:${this.port}`);
    });
  }
  private configureMiddleware(): void {
    this.app.use(express.json());
  }

  private configureRoutes(): void {
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      console.log('REQUEST:', req.method, req.url);
      next();
    });
    this.app.use('/', usersRouter);
  }
}

const port = Number(process.env.PORT ?? 3000);
const server = new Server(port);
