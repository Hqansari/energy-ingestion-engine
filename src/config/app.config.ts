import { registerAs } from "@nestjs/config";

export default registerAs("app", () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  batchSize: parseInt(process.env.BATCH_SIZE, 10) || 100,
  batchTimeout: parseInt(process.env.BATCH_TIMEOUT_MS, 10) || 5000,
  efficiencyThreshold: parseFloat(process.env.EFFICIENCY_THRESHOLD) || 0.85,
  logLevel: process.env.LOG_LEVEL || "info",
  enableQueryLogging: process.env.ENABLE_QUERY_LOGGING === "true",
}));
