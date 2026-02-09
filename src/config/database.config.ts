import { registerAs } from "@nestjs/config";

export default registerAs("database", () => ({
  host: process.env.DATABASE_HOST || "localhost",
  port: parseInt(process.env.DATABASE_PORT, 10) || 5432,
  database: process.env.DATABASE_NAME || "energy_ingestion",
  username: process.env.DATABASE_USER || "postgres",
  password: process.env.DATABASE_PASSWORD || "postgres123",
  poolSize: parseInt(process.env.DATABASE_POOL_SIZE, 10) || 20,
  ssl: process.env.DATABASE_SSL === "true",
}));
