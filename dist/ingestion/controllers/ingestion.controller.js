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
var IngestionController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IngestionController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const services_1 = require("../services");
let IngestionController = IngestionController_1 = class IngestionController {
    constructor(meterService, vehicleService) {
        this.meterService = meterService;
        this.vehicleService = vehicleService;
        this.logger = new common_1.Logger(IngestionController_1.name);
    }
    async ingest(data) {
        try {
            if ("telemetry" in data) {
                const batch = data;
                const meterData = batch.telemetry.filter((t) => t.type === "meter");
                const vehicleData = batch.telemetry.filter((t) => t.type === "vehicle");
                await Promise.all([
                    meterData.length > 0
                        ? this.meterService.ingestBatch(meterData)
                        : Promise.resolve(),
                    vehicleData.length > 0
                        ? this.vehicleService.ingestBatch(vehicleData)
                        : Promise.resolve(),
                ]);
                this.logger.log(`Processed batch: ${meterData.length} meters, ${vehicleData.length} vehicles`);
            }
            else {
                const single = data;
                if (single.type === "meter") {
                    await this.meterService.ingest(single);
                }
                else {
                    await this.vehicleService.ingest(single);
                }
            }
            return {
                status: "accepted",
                message: "Telemetry data ingested successfully",
            };
        }
        catch (error) {
            this.logger.error("Ingestion failed", error.stack);
            throw error;
        }
    }
};
exports.IngestionController = IngestionController;
__decorate([
    (0, common_1.Post)("ingest"),
    (0, common_1.HttpCode)(common_1.HttpStatus.ACCEPTED),
    (0, swagger_1.ApiOperation)({ summary: "Ingest telemetry data (single or batch)" }),
    (0, swagger_1.ApiResponse)({
        status: 202,
        description: "Telemetry accepted for processing",
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Invalid telemetry data" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IngestionController.prototype, "ingest", null);
exports.IngestionController = IngestionController = IngestionController_1 = __decorate([
    (0, swagger_1.ApiTags)("Telemetry Ingestion"),
    (0, common_1.Controller)("v1/telemetry"),
    __metadata("design:paramtypes", [services_1.MeterIngestionService,
        services_1.VehicleIngestionService])
], IngestionController);
//# sourceMappingURL=ingestion.controller.js.map