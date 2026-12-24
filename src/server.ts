import mongoose from "mongoose";
import { Server } from "http";
import app from "./app";
import config from "./config";
import seedSuperAdmin from "./DB/seedSuperAdmin";

let server: Server | undefined;

const shutdown = (reason: string, error?: unknown) => {
  console.error(`${reason}. Shutting down...`);
  if (error) console.error(error);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
};

const main = async () => {
  try {
    await mongoose.connect(config.databaseUrl);
    console.log("Database connected");

    await seedSuperAdmin();

    server = app.listen(config.port, () => {
      console.log(`Server running on port ${config.port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

main();

process.on("unhandledRejection", (error) => shutdown("Unhandled rejection", error));
process.on("uncaughtException", (error) => shutdown("Uncaught exception", error));
process.on("SIGTERM", () => shutdown("SIGTERM received"));
