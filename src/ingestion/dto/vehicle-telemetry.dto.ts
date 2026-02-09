import { IsString, IsNumber, IsDateString, Min, Max } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class VehicleTelemetryDto {
  @ApiProperty({ example: "vehicle", enum: ["vehicle"] })
  @IsString()
  type: "vehicle";

  @ApiProperty({ example: "VEH-001" })
  @IsString()
  vehicleId: string;

  @ApiProperty({ example: 78.5, description: "State of Charge in %" })
  @IsNumber()
  @Min(0)
  @Max(100)
  soc: number;

  @ApiProperty({ example: 123.45, description: "DC power delivered in kWh" })
  @IsNumber()
  @Min(0)
  kwhDeliveredDc: number;

  @ApiProperty({ example: 32.1, description: "Battery temperature in °C" })
  @IsNumber()
  @Min(-40)
  @Max(100)
  batteryTemp: number;

  @ApiProperty({ example: "2026-02-09T10:30:00Z" })
  @IsDateString()
  timestamp: string;
}
