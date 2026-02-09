import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {
  VehicleCurrentState,
  VehicleTelemetryHistory,
} from "../../database/entities";
import { VehicleTelemetryDto } from "../dto";

@Injectable()
export class VehicleIngestionService {
  private readonly logger = new Logger(VehicleIngestionService.name);

  constructor(
    @InjectRepository(VehicleCurrentState)
    private vehicleStateRepo: Repository<VehicleCurrentState>,
    @InjectRepository(VehicleTelemetryHistory)
    private vehicleHistoryRepo: Repository<VehicleTelemetryHistory>,
  ) {}

  async ingest(telemetry: VehicleTelemetryDto): Promise<void> {
    const timestamp = new Date(telemetry.timestamp);

    // Insert into historical table
    await this.vehicleHistoryRepo.insert({
      vehicleId: telemetry.vehicleId,
      soc: telemetry.soc,
      kwhDeliveredDc: telemetry.kwhDeliveredDc,
      batteryTemp: telemetry.batteryTemp,
      timestamp,
    });

    // Upsert into current state
    await this.vehicleStateRepo.upsert(
      {
        vehicleId: telemetry.vehicleId,
        soc: telemetry.soc,
        kwhDeliveredDc: telemetry.kwhDeliveredDc,
        batteryTemp: telemetry.batteryTemp,
        lastReadingAt: timestamp,
        isCharging: telemetry.kwhDeliveredDc > 0,
      },
      ["vehicleId"],
    );

    this.logger.debug(`Ingested vehicle telemetry: ${telemetry.vehicleId}`);
  }

  async ingestBatch(telemetry: VehicleTelemetryDto[]): Promise<void> {
    if (telemetry.length === 0) return;

    const historyRecords = telemetry.map((t) => ({
      vehicleId: t.vehicleId,
      soc: t.soc,
      kwhDeliveredDc: t.kwhDeliveredDc,
      batteryTemp: t.batteryTemp,
      timestamp: new Date(t.timestamp),
    }));

    await this.vehicleHistoryRepo.insert(historyRecords);

    const stateRecords = telemetry.map((t) => ({
      vehicleId: t.vehicleId,
      soc: t.soc,
      kwhDeliveredDc: t.kwhDeliveredDc,
      batteryTemp: t.batteryTemp,
      lastReadingAt: new Date(t.timestamp),
      isCharging: t.kwhDeliveredDc > 0,
    }));

    await this.vehicleStateRepo.upsert(stateRecords, ["vehicleId"]);

    this.logger.log(`Ingested batch of ${telemetry.length} vehicle readings`);
  }
}
