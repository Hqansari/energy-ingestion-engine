import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import {
  MeterCurrentState,
  MeterTelemetryHistory,
  VehicleCurrentState,
  VehicleTelemetryHistory,
} from "../database/entities";
import { MeterIngestionService, VehicleIngestionService } from "./services";
import { IngestionController } from "./controllers/ingestion.controller";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterCurrentState,
      MeterTelemetryHistory,
      VehicleCurrentState,
      VehicleTelemetryHistory,
    ]),
  ],
  controllers: [IngestionController],
  providers: [MeterIngestionService, VehicleIngestionService],
  exports: [MeterIngestionService, VehicleIngestionService],
})
export class IngestionModule {}
