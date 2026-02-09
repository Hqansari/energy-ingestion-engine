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
exports.TelemetryBatchDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const meter_telemetry_dto_1 = require("./meter-telemetry.dto");
const vehicle_telemetry_dto_1 = require("./vehicle-telemetry.dto");
class TelemetryBatchDto {
}
exports.TelemetryBatchDto = TelemetryBatchDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: "array",
        items: {
            oneOf: [
                { $ref: "#/components/schemas/MeterTelemetryDto" },
                { $ref: "#/components/schemas/VehicleTelemetryDto" },
            ],
        },
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => Object, {
        discriminator: {
            property: "type",
            subTypes: [
                { value: meter_telemetry_dto_1.MeterTelemetryDto, name: "meter" },
                { value: vehicle_telemetry_dto_1.VehicleTelemetryDto, name: "vehicle" },
            ],
        },
        keepDiscriminatorProperty: true,
    }),
    __metadata("design:type", Array)
], TelemetryBatchDto.prototype, "telemetry", void 0);
//# sourceMappingURL=telemetry-batch.dto.js.map