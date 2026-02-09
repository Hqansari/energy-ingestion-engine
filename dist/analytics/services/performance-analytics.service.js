"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerformanceAnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
let PerformanceAnalyticsService = class PerformanceAnalyticsService {
    constructor(vehicleHistoryRepo, meterHistoryRepo) {
        this.vehicleHistoryRepo = vehicleHistoryRepo;
        this.meterHistoryRepo = meterHistoryRepo;
    }
    async getPerformance(vehicleId, hours = 24) {
        const endTime = new Date();
        const startTime = new Date(endTime.getTime() - hours * 60 * 60 * 1000);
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
            throw new common_1.NotFoundException(`No data found for vehicle ${vehicleId} in the last ${hours} hours`);
        }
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
        const efficiencyRatio = totalAcConsumed > 0 ? totalDcDelivered / totalAcConsumed : 0;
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
    getEfficiencyStatus(ratio) {
        if (ratio >= 0.9)
            return "EXCELLENT";
        if (ratio >= 0.85)
            return "NORMAL";
        if (ratio >= 0.8)
            return "WARNING";
        return "CRITICAL";
    }
};
exports.PerformanceAnalyticsService = PerformanceAnalyticsService;
exports.PerformanceAnalyticsService = PerformanceAnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.VehicleTelemetryHistory)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.MeterTelemetryHistory)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PerformanceAnalyticsService);
//# sourceMappingURL=performance-analytics.service.js.map