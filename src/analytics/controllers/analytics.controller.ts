import {
  Controller,
  Get,
  Param,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from "@nestjs/swagger";
import { PerformanceAnalyticsService } from "../services/performance-analytics.service";

@ApiTags("Analytics")
@Controller("v1/analytics")
export class AnalyticsController {
  constructor(private readonly analyticsService: PerformanceAnalyticsService) {}

  @Get("performance/:vehicleId")
  @ApiOperation({ summary: "Get vehicle performance analytics" })
  @ApiParam({ name: "vehicleId", example: "VEH-001" })
  @ApiQuery({
    name: "hours",
    required: false,
    example: 24,
    description: "Time window in hours",
  })
  @ApiResponse({
    status: 200,
    description: "Performance analytics retrieved successfully",
  })
  @ApiResponse({
    status: 404,
    description: "Vehicle not found or no data available",
  })
  async getPerformance(
    @Param("vehicleId") vehicleId: string,
    @Query("hours", new DefaultValuePipe(24), ParseIntPipe) hours: number,
  ) {
    return this.analyticsService.getPerformance(vehicleId, hours);
  }
}
