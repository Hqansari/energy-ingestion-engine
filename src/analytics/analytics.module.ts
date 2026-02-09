import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import {
  VehicleTelemetryHistory,
  MeterTelemetryHistory,
} from "../database/entities";
import { PerformanceAnalyticsService } from "./services/performance-analytics.service";
import { AnalyticsController } from "./controllers/analytics.controller";

@Module({
  imports: [
    TypeOrmModule.forFeature([VehicleTelemetryHistory, MeterTelemetryHistory]),
  ],
  controllers: [AnalyticsController],
  providers: [PerformanceAnalyticsService],
  exports: [PerformanceAnalyticsService],
})
export class AnalyticsModule {}
