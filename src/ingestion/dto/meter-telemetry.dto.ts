import { IsString, IsNumber, IsDateString, Min, Max } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class MeterTelemetryDto {
  @ApiProperty({ example: "meter", enum: ["meter"] })
  @IsString()
  type: "meter";

  @ApiProperty({ example: "MTR-001" })
  @IsString()
  meterId: string;

  @ApiProperty({ example: 145.67, description: "AC power consumed in kWh" })
  @IsNumber()
  @Min(0)
  kwhConsumedAc: number;

  @ApiProperty({ example: 240.5, description: "Voltage in V" })
  @IsNumber()
  @Min(0)
  @Max(500)
  voltage: number;

  @ApiProperty({ example: "2026-02-09T10:30:00Z" })
  @IsDateString()
  timestamp: string;
}
