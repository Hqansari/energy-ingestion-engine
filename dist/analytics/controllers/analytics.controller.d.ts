import { PerformanceAnalyticsService } from "../services/performance-analytics.service";
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: PerformanceAnalyticsService);
    getPerformance(vehicleId: string, hours: number): Promise<import("../services/performance-analytics.service").PerformanceAnalytics>;
}
