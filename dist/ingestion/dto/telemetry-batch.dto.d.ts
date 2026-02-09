import { MeterTelemetryDto } from "./meter-telemetry.dto";
import { VehicleTelemetryDto } from "./vehicle-telemetry.dto";
export declare class TelemetryBatchDto {
    telemetry: (MeterTelemetryDto | VehicleTelemetryDto)[];
}
