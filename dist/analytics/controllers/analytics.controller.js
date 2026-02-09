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
exports.AnalyticsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const performance_analytics_service_1 = require("../services/performance-analytics.service");
let AnalyticsController = class AnalyticsController {
    constructor(analyticsService) {
        this.analyticsService = analyticsService;
    }
    async getPerformance(vehicleId, hours) {
        return this.analyticsService.getPerformance(vehicleId, hours);
    }
};
exports.AnalyticsController = AnalyticsController;
__decorate([
    (0, common_1.Get)("performance/:vehicleId"),
    (0, swagger_1.ApiOperation)({ summary: "Get vehicle performance analytics" }),
    (0, swagger_1.ApiParam)({ name: "vehicleId", example: "VEH-001" }),
    (0, swagger_1.ApiQuery)({
        name: "hours",
        required: false,
        example: 24,
        description: "Time window in hours",
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Performance analytics retrieved successfully",
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: "Vehicle not found or no data available",
    }),
    __param(0, (0, common_1.Param)("vehicleId")),
    __param(1, (0, common_1.Query)("hours", new common_1.DefaultValuePipe(24), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], AnalyticsController.prototype, "getPerformance", null);
exports.AnalyticsController = AnalyticsController = __decorate([
    (0, swagger_1.ApiTags)("Analytics"),
    (0, common_1.Controller)("v1/analytics"),
    __metadata("design:paramtypes", [performance_analytics_service_1.PerformanceAnalyticsService])
], AnalyticsController);
//# sourceMappingURL=analytics.controller.js.map