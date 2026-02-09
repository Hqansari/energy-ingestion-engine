import { Repository } from "typeorm";
import { VehicleTelemetryHistory, MeterTelemetryHistory } from "../../database/entities";
export interface PerformanceAnalytics {
    vehicleId: string;
    period: {
        start: Date;
        end: Date;
        hours: number;
    };
    energy: {
        totalAcConsumed: number;
        totalDcDelivered: number;
        unit: string;
    };
    efficiency: {
        ratio: number;
        percentage: number;
        status: "EXCELLENT" | "NORMAL" | "WARNING" | "CRITICAL";
        threshold: number;
    };
    battery: {
        averageTemp: number;
        minTemp: number;
        maxTemp: number;
        unit: string;
    };
    dataPoints: {
        meterReadings: number;
        vehicleReadings: number;
    };
}
export declare class PerformanceAnalyticsService {
    private vehicleHistoryRepo;
    private meterHistoryRepo;
    constructor(vehicleHistoryRepo: Repository<VehicleTelemetryHistory>, meterHistoryRepo: Repository<MeterTelemetryHistory>);
    getPerformance(vehicleId: string, hours?: number): Promise<PerformanceAnalytics>;
    private getEfficiencyStatus;
}
