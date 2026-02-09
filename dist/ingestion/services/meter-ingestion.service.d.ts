import { Repository } from "typeorm";
import { MeterCurrentState, MeterTelemetryHistory } from "../../database/entities";
import { MeterTelemetryDto } from "../dto";
export declare class MeterIngestionService {
    private meterStateRepo;
    private meterHistoryRepo;
    private readonly logger;
    constructor(meterStateRepo: Repository<MeterCurrentState>, meterHistoryRepo: Repository<MeterTelemetryHistory>);
    ingest(telemetry: MeterTelemetryDto): Promise<void>;
    ingestBatch(telemetry: MeterTelemetryDto[]): Promise<void>;
}
