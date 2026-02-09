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
var MeterIngestionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeterIngestionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../../database/entities");
let MeterIngestionService = MeterIngestionService_1 = class MeterIngestionService {
    constructor(meterStateRepo, meterHistoryRepo) {
        this.meterStateRepo = meterStateRepo;
        this.meterHistoryRepo = meterHistoryRepo;
        this.logger = new common_1.Logger(MeterIngestionService_1.name);
    }
    async ingest(telemetry) {
        const timestamp = new Date(telemetry.timestamp);
        await this.meterHistoryRepo.insert({
            meterId: telemetry.meterId,
            kwhConsumedAc: telemetry.kwhConsumedAc,
            voltage: telemetry.voltage,
            timestamp,
        });
        await this.meterStateRepo.upsert({
            meterId: telemetry.meterId,
            kwhConsumedAc: telemetry.kwhConsumedAc,
            voltage: telemetry.voltage,
            lastReadingAt: timestamp,
        }, ["meterId"]);
        this.logger.debug(`Ingested meter telemetry: ${telemetry.meterId}`);
    }
    async ingestBatch(telemetry) {
        if (telemetry.length === 0)
            return;
        const historyRecords = telemetry.map((t) => ({
            meterId: t.meterId,
            kwhConsumedAc: t.kwhConsumedAc,
            voltage: t.voltage,
            timestamp: new Date(t.timestamp),
        }));
        await this.meterHistoryRepo.insert(historyRecords);
        const stateRecords = telemetry.map((t) => ({
            meterId: t.meterId,
            kwhConsumedAc: t.kwhConsumedAc,
            voltage: t.voltage,
            lastReadingAt: new Date(t.timestamp),
        }));
        await this.meterStateRepo.upsert(stateRecords, ["meterId"]);
        this.logger.log(`Ingested batch of ${telemetry.length} meter readings`);
    }
};
exports.MeterIngestionService = MeterIngestionService;
exports.MeterIngestionService = MeterIngestionService = MeterIngestionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.MeterCurrentState)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.MeterTelemetryHistory)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], MeterIngestionService);
//# sourceMappingURL=meter-ingestion.service.js.map