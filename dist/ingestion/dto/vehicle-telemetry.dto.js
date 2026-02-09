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
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleTelemetryDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class VehicleTelemetryDto {
}
exports.VehicleTelemetryDto = VehicleTelemetryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "vehicle", enum: ["vehicle"] }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VehicleTelemetryDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "VEH-001" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VehicleTelemetryDto.prototype, "vehicleId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 78.5, description: "State of Charge in %" }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], VehicleTelemetryDto.prototype, "soc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 123.45, description: "DC power delivered in kWh" }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], VehicleTelemetryDto.prototype, "kwhDeliveredDc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 32.1, description: "Battery temperature in °C" }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(-40),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], VehicleTelemetryDto.prototype, "batteryTemp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "2026-02-09T10:30:00Z" }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], VehicleTelemetryDto.prototype, "timestamp", void 0);
//# sourceMappingURL=vehicle-telemetry.dto.js.map