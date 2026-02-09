import { TelemetryBatchDto, MeterTelemetryDto, VehicleTelemetryDto } from "../dto";
import { MeterIngestionService, VehicleIngestionService } from "../services";
export declare class IngestionController {
    private readonly meterService;
    private readonly vehicleService;
    private readonly logger;
    constructor(meterService: MeterIngestionService, vehicleService: VehicleIngestionService);
    ingest(data: TelemetryBatchDto | MeterTelemetryDto | VehicleTelemetryDto): Promise<{
        status: string;
        message: string;
    }>;
}
