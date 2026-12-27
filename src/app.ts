import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import config from "./config";
import AppError from "./errors/AppError";
import routes from "./routes";
import notFound from "./middlewares/notFound";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import { sanitizeInput } from "./middlewares/sanitize";

const app: Application = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:3002",
      "https://maxadmin.maxgensoft.com",
      "https://www.maxadmin.maxgensoft.com",
      "https://maxgensoft.com",
      "https://www.maxgensoft.com",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(sanitizeInput);

if (config.env !== "production") app.use(morgan("dev"));

app.get("/", (_req: Request, res: Response) => {
  res.json({ success: true, message: "Maxgensoft API is running" });
});

app.use("/api/v1", routes);

app.use(notFound);
app.use(globalErrorHandler);

export default app;
