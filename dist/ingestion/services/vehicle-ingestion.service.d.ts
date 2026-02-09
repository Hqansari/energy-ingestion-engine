import { Repository } from "typeorm";
import { VehicleCurrentState, VehicleTelemetryHistory } from "../../database/entities";
import { VehicleTelemetryDto } from "../dto";
export declare class VehicleIngestionService {
    private vehicleStateRepo;
    private vehicleHistoryRepo;
    private readonly logger;
    constructor(vehicleStateRepo: Repository<VehicleCurrentState>, vehicleHistoryRepo: Repository<VehicleTelemetryHistory>);
    ingest(telemetry: VehicleTelemetryDto): Promise<void>;
    ingestBatch(telemetry: VehicleTelemetryDto[]): Promise<void>;
}
