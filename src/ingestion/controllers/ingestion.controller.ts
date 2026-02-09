import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import {
  TelemetryBatchDto,
  MeterTelemetryDto,
  VehicleTelemetryDto,
} from "../dto";
import { MeterIngestionService, VehicleIngestionService } from "../services";

@ApiTags("Telemetry Ingestion")
@Controller("v1/telemetry")
export class IngestionController {
  private readonly logger = new Logger(IngestionController.name);

  constructor(
    private readonly meterService: MeterIngestionService,
    private readonly vehicleService: VehicleIngestionService,
  ) {}

  @Post("ingest")
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOperation({ summary: "Ingest telemetry data (single or batch)" })
  @ApiResponse({
    status: 202,
    description: "Telemetry accepted for processing",
  })
  @ApiResponse({ status: 400, description: "Invalid telemetry data" })
  async ingest(
    @Body() data: TelemetryBatchDto | MeterTelemetryDto | VehicleTelemetryDto,
  ) {
    try {
      // Check if it's a batch
      if ("telemetry" in data) {
        const batch = data as TelemetryBatchDto;

        // Separate meter and vehicle telemetry
        const meterData = batch.telemetry.filter(
          (t) => t.type === "meter",
        ) as MeterTelemetryDto[];
        const vehicleData = batch.telemetry.filter(
          (t) => t.type === "vehicle",
        ) as VehicleTelemetryDto[];

        // Process in parallel
        await Promise.all([
          meterData.length > 0
            ? this.meterService.ingestBatch(meterData)
            : Promise.resolve(),
          vehicleData.length > 0
            ? this.vehicleService.ingestBatch(vehicleData)
            : Promise.resolve(),
        ]);

        this.logger.log(
          `Processed batch: ${meterData.length} meters, ${vehicleData.length} vehicles`,
        );
      } else {
        // Single telemetry
        const single = data as MeterTelemetryDto | VehicleTelemetryDto;

        if (single.type === "meter") {
          await this.meterService.ingest(single);
        } else {
          await this.vehicleService.ingest(single);
        }
      }

      return {
        status: "accepted",
        message: "Telemetry data ingested successfully",
      };
    } catch (error) {
      this.logger.error("Ingestion failed", error.stack);
      throw error;
    }
  }
}
