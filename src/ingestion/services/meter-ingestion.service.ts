import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {
  MeterCurrentState,
  MeterTelemetryHistory,
} from "../../database/entities";
import { MeterTelemetryDto } from "../dto";

@Injectable()
export class MeterIngestionService {
  private readonly logger = new Logger(MeterIngestionService.name);

  constructor(
    @InjectRepository(MeterCurrentState)
    private meterStateRepo: Repository<MeterCurrentState>,
    @InjectRepository(MeterTelemetryHistory)
    private meterHistoryRepo: Repository<MeterTelemetryHistory>,
  ) {}

  async ingest(telemetry: MeterTelemetryDto): Promise<void> {
    const timestamp = new Date(telemetry.timestamp);

    // Insert into historical table (cold path)
    await this.meterHistoryRepo.insert({
      meterId: telemetry.meterId,
      kwhConsumedAc: telemetry.kwhConsumedAc,
      voltage: telemetry.voltage,
      timestamp,
    });

    // Upsert into current state (hot path)
    await this.meterStateRepo.upsert(
      {
        meterId: telemetry.meterId,
        kwhConsumedAc: telemetry.kwhConsumedAc,
        voltage: telemetry.voltage,
        lastReadingAt: timestamp,
      },
      ["meterId"],
    );

    this.logger.debug(`Ingested meter telemetry: ${telemetry.meterId}`);
  }

  async ingestBatch(telemetry: MeterTelemetryDto[]): Promise<void> {
    if (telemetry.length === 0) return;

    // Batch insert into history
    const historyRecords = telemetry.map((t) => ({
      meterId: t.meterId,
      kwhConsumedAc: t.kwhConsumedAc,
      voltage: t.voltage,
      timestamp: new Date(t.timestamp),
    }));

    await this.meterHistoryRepo.insert(historyRecords);

    // Batch upsert current state
    const stateRecords = telemetry.map((t) => ({
      meterId: t.meterId,
      kwhConsumedAc: t.kwhConsumedAc,
      voltage: t.voltage,
      lastReadingAt: new Date(t.timestamp),
    }));

    await this.meterStateRepo.upsert(stateRecords, ["meterId"]);

    this.logger.log(`Ingested batch of ${telemetry.length} meter readings`);
  }
}
