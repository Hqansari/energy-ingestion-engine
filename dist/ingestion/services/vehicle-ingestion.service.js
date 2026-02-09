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
var VehicleIngestionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleIngestionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
let VehicleIngestionService = VehicleIngestionService_1 = class VehicleIngestionService {
    constructor(vehicleStateRepo, vehicleHistoryRepo) {
        this.vehicleStateRepo = vehicleStateRepo;
        this.vehicleHistoryRepo = vehicleHistoryRepo;
        this.logger = new common_1.Logger(VehicleIngestionService_1.name);
    }
    async ingest(telemetry) {
        const timestamp = new Date(telemetry.timestamp);
        await this.vehicleHistoryRepo.insert({
            vehicleId: telemetry.vehicleId,
            soc: telemetry.soc,
            kwhDeliveredDc: telemetry.kwhDeliveredDc,
            batteryTemp: telemetry.batteryTemp,
            timestamp,
        });
        await this.vehicleStateRepo.upsert({
            vehicleId: telemetry.vehicleId,
            soc: telemetry.soc,
            kwhDeliveredDc: telemetry.kwhDeliveredDc,
            batteryTemp: telemetry.batteryTemp,
            lastReadingAt: timestamp,
            isCharging: telemetry.kwhDeliveredDc > 0,
        }, ["vehicleId"]);
        this.logger.debug(`Ingested vehicle telemetry: ${telemetry.vehicleId}`);
    }
    async ingestBatch(telemetry) {
        if (telemetry.length === 0)
            return;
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
};
exports.VehicleIngestionService = VehicleIngestionService;
exports.VehicleIngestionService = VehicleIngestionService = VehicleIngestionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.VehicleCurrentState)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.VehicleTelemetryHistory)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], VehicleIngestionService);
//# sourceMappingURL=vehicle-ingestion.service.js.map