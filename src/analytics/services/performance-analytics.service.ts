import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {
  VehicleTelemetryHistory,
  MeterTelemetryHistory,
} from "../../database/entities";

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

@Injectable()
export class PerformanceAnalyticsService {
  constructor(
    @InjectRepository(VehicleTelemetryHistory) private vehicleHistoryRepo: Repository<VehicleTelemetryHistory>,
    @InjectRepository(MeterTelemetryHistory) private meterHistoryRepo: Repository<MeterTelemetryHistory>,
  ) {}

  async getPerformance(
    vehicleId: string,
    hours: number = 24,
  ): Promise<PerformanceAnalytics> {
    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - hours * 60 * 60 * 1000);

    // Get vehicle data
    const vehicleData = await this.vehicleHistoryRepo
      .createQueryBuilder("v")
      .select("SUM(v.kwh_delivered_dc)", "totalDcDelivered")
      .addSelect("AVG(v.battery_temp)", "avgTemp")
      .addSelect("MIN(v.battery_temp)", "minTemp")
      .addSelect("MAX(v.battery_temp)", "maxTemp")
      .addSelect("COUNT(*)", "vehicleReadings")
      .where("v.vehicle_id = :vehicleId", { vehicleId })
      .andWhere("v.timestamp >= :startTime", { startTime })
      .andWhere("v.timestamp <= :endTime", { endTime })
      .getRawOne();

    if (!vehicleData || vehicleData.vehicleReadings === "0") {
      throw new NotFoundException(
        `No data found for vehicle ${vehicleId} in the last ${hours} hours`,
      );
    }

    // Get correlated meter data (assuming vehicleId matches meterId for simplicity)
    const meterData = await this.meterHistoryRepo
      .createQueryBuilder("m")
      .select("SUM(m.kwh_consumed_ac)", "totalAcConsumed")
      .addSelect("COUNT(*)", "meterReadings")
      .where("m.meter_id = :meterId", { meterId: vehicleId })
      .andWhere("m.timestamp >= :startTime", { startTime })
      .andWhere("m.timestamp <= :endTime", { endTime })
      .getRawOne();

    const totalDcDelivered = parseFloat(vehicleData.totalDcDelivered) || 0;
    const totalAcConsumed = parseFloat(meterData?.totalAcConsumed) || 0;
    const efficiencyRatio =
      totalAcConsumed > 0 ? totalDcDelivered / totalAcConsumed : 0;

    return {
      vehicleId,
      period: {
        start: startTime,
        end: endTime,
        hours,
      },
      energy: {
        totalAcConsumed: Math.round(totalAcConsumed * 100) / 100,
        totalDcDelivered: Math.round(totalDcDelivered * 100) / 100,
        unit: "kWh",
      },
      efficiency: {
        ratio: Math.round(efficiencyRatio * 1000) / 1000,
        percentage: Math.round(efficiencyRatio * 10000) / 100,
        status: this.getEfficiencyStatus(efficiencyRatio),
        threshold: 0.85,
      },
      battery: {
        averageTemp: Math.round(parseFloat(vehicleData.avgTemp) * 10) / 10,
        minTemp: Math.round(parseFloat(vehicleData.minTemp) * 10) / 10,
        maxTemp: Math.round(parseFloat(vehicleData.maxTemp) * 10) / 10,
        unit: "°C",
      },
      dataPoints: {
        meterReadings: parseInt(meterData?.meterReadings) || 0,
        vehicleReadings: parseInt(vehicleData.vehicleReadings),
      },
    };
  }

  private getEfficiencyStatus(
    ratio: number,
  ): "EXCELLENT" | "NORMAL" | "WARNING" | "CRITICAL" {
    if (ratio >= 0.9) return "EXCELLENT";
    if (ratio >= 0.85) return "NORMAL";
    if (ratio >= 0.8) return "WARNING";
    return "CRITICAL";
  }
}
